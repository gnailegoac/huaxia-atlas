"""Build a geographically thinned gazetteer from the pinned Pleiades GIS and JSON exports.

Usage: python tools/build_world_places.py --cache PATH
Requires only the Python standard library. Cached downloads can be reused offline.
Pleiades © its contributors, CC BY 3.0. Natural Earth country outlines are public domain.
"""
import argparse
import csv
import json
import math
import re
import time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REV = '859d0d5ed785e688c3accd9a34739180968bf917'
BASE = f'https://raw.githubusercontent.com/isawnyu/pleiades.datasets/{REV}/data'
COUNTRIES = ('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/'
             'f1890d9f152c896d250a77557a5751a93d494776/geojson/ne_110m_admin_0_countries.geojson')


def cached(directory, filename, url):
    path = directory / filename
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        for i in range(4):
            try:
                with urlopen(Request(url, headers={'User-Agent': 'YushiHistoricalAtlas/1'}), timeout=40) as response:
                    data = response.read()
                temp = path.with_suffix('.part')
                temp.write_bytes(data)
                temp.replace(path)
                break
            except OSError:
                if i == 3:
                    raise
                time.sleep(i+1)
    return path


def load_table(directory, key):
    path = cached(directory, key+'.csv', f'{BASE}/gis/{key}.csv')
    with path.open(encoding='utf-8-sig', newline='') as data:
        return list(csv.DictReader(data))


def year(text):
    text = re.sub(r'^(AD|CE)\s+(\d+)$', r'\2 \1', text.strip(), flags=re.I)
    match = re.fullmatch(r'(\d+)\s+(BC|AD|BCE|CE)', text.strip(), flags=re.I)
    if match:
        return int(match[1]) * (-1 if match[2].upper().startswith('B') else 1)
    if re.fullmatch(r'-?\d+', text.strip()):
        return int(text)
    raise ValueError(text)


def inside(x, y, ring):
    hit = False
    for a,b in zip(ring, ring[1:]):
        if (a[1] > y) != (b[1] > y) and x < a[0] + (b[0]-a[0])*(y-a[1])/(b[1]-a[1]):
            hit = not hit
    return hit


def chinese_label(text):
    return bool(re.search(r'[\u3400-\u9fff]', text)) and all(
        not char.isalpha() or '\u3400' <= char <= '\u9fff' for char in text
    )


def apply_chinese_names(rows):
    # Key the Chinese form to the dated name, not to the site or its modern town.
    path = ROOT/'tools/pleiades-zh-names.tsv'
    with path.open(encoding='utf8', newline='') as f:
        translations = {}
        for item in csv.DictReader(f, delimiter='\t'):
            key = (item['place_id'], item['name_id'])
            if key in translations:
                raise ValueError(f'Duplicate Pleiades name: {key}')
            translations[key] = (item['original'], item['zh'])
    used = set()
    for row in rows:
        key = (row[7], row[8])
        if key not in translations:
            raise ValueError(f'Missing Chinese display name: {key} {row[2]}')
        original, chinese = translations[key]
        if original != row[2] or not chinese_label(chinese):
            raise ValueError(f'Invalid Chinese mapping for {key}: {original}, {chinese}')
        if row[3] and not chinese_label(row[3]):
            raise ValueError(f'Missing Chinese modern location for {key}: {row[3]}')
        row[2] = chinese
        row[9] = list(dict.fromkeys([original, *row[9]]))
        used.add(key)
    if used!=translations.keys():
        raise ValueError(f'Unknown historical names: {translations.keys()-used}')


def build(directory, output):
    with (ROOT/'tools/pleiades-modern-zh.tsv').open(encoding='utf8', newline='') as table:
        modern_zh = {entry['original']: entry['zh'] for entry in csv.DictReader(table, delimiter='\t')}
    places = {p['id']:p for p in load_table(directory,'places') if p['location_precision']=='precise'}
    kinds = defaultdict(set)
    for t in load_table(directory, 'places_place_types'):
        kinds[t['place_id']].add(t['place_type'])
    vocabulary = {}
    for t in load_table(directory, 'time_periods'):
        if t['lower_bound'] and t['upper_bound']:
            vocabulary[t['key']] = year(t['lower_bound']), year(t['upper_bound'])
    # Require a documented form, a certain association, and a precise settlement.
    # The CSV's date extrema are only used to shortlist. The actual name intervals
    # come from the separate attestations in the full JSON, preserving their gaps.
    candidates = defaultdict(list)
    for n in load_table(directory, 'names'):
        k = n['place_id']
        if (k not in places or not kinds[k] & {'urban','settlement'} or n['name_type'] != 'geographic'
                or n['association_certainty'] != 'certain' or n['transcription_completeness'] != 'complete'
                or not n['attested_form'] or not n['romanized_form_1']
                or not n['year_after_which'] or int(n['year_after_which']) > 1644
                or n['language_tag'] not in {'la','grc','grc-Linb','grc-Latn','akk','egy','hbo',
                                             'sux','cop','hit','egy-leidentr','arc','peo','sa','pal'}):
            continue
        candidates[k].append(n)
    cells = defaultdict(list)
    for k,names in candidates.items():
        p = places[k]
        x, y = float(p['representative_longitude']), float(p['representative_latitude'])
        # This is a legibility sample. Prefer urban centres and stronger attestations
        # within each cell; it is not an estimate of settlement density.
        score = ('urban' in kinds[k], len(names), -int(k))
        cells[math.floor(x/1.9), math.floor(y/1.9)].append((score,k))
    chosen = sorted(k for cell in cells.values() for _,k in sorted(cell,reverse=True)[:2])
    countries = []
    for f in json.loads(cached(directory, 'countries.geojson', COUNTRIES).read_text('utf8'))['features']:
        g = f['geometry']
        for polygon in g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]:
            ring = polygon[0]
            xs,ys=zip(*ring)
            countries.append((min(xs),min(ys),max(xs),max(ys),polygon,f['properties']))

    def country_at(x, y):
        for a,b,c,d,polygon,props in countries:
            if a<=x<=c and b<=y<=d and inside(x,y,polygon[0]) and not any(inside(x,y,h) for h in polygon[1:]):
                return props['CONTINENT'].lower().replace(' ','-'), props['NAME_ZH']
        # Coastlines and small islands often fall outside Natural Earth's 1:110m
        # land. The bands below only index these Old World records for navigation.
        zone = 'africa' if y<37.35 and x<34.3 and (x>=-18 and y<31.5 or x<12) else 'asia' if x>28.8 and y<42.3 or x>58 else 'europe'
        return zone, ''

    def process(k):
        url = f"{BASE}/json/{'/'.join(k[:-2])}/{k}.json"
        p = json.loads(cached(directory,'records/'+k+'.json',url).read_text('utf8'))
        geo = places[k]
        x,y=round(float(geo['representative_longitude']),4),round(float(geo['representative_latitude']),4)
        zone, country=country_at(x,y)
        modern_names = sorted({n['romanized'].split(',')[0].strip() for n in p['names']
                               if n.get('nameType')=='associated_modern' and n.get('romanized')
                               and n.get('associationCertainty')=='certain'})
        modern_labels = dict.fromkeys(modern_zh.get(n, n) for n in modern_names)
        modern = ' · '.join(filter(None,[country, ' / '.join(modern_labels)]))
        modern_aliases = {n for n in modern_names if n in modern_zh}
        valid = {row['id']:row for row in candidates[k]}
        intervals=[]
        for n in p['names']:
            if n['id'] not in valid:
                continue
            row = valid[n['id']]
            for attestation in n['attestations']:
                if attestation['confidence']!='confident' or attestation['timePeriod'] not in vocabulary:
                    continue
                a,b=vocabulary[attestation['timePeriod']]
                if n.get('start') is not None: a=max(a,n['start'])
                if n.get('end') is not None: b=min(b,n['end'])
                # The name of the Roman colony cannot predate its foundation.
                # https://www.narbonne.fr/musee-narbo-via
                if (k, n['id']) == ('246347', 'col-narbo-martius'):
                    a = max(a, -118)
                if a<=min(b,1644):
                    intervals.append((a,min(b,1644),row['romanized_form_1'],row['attested_form'],n['id']))
        dates = sorted({d for a,b,*_ in intervals for d in (a,b+1)})
        rows=[]
        for a, end in zip(dates,dates[1:]):
            active = sorted((i for i in intervals if i[0]<=a<=i[1]),key=lambda i:(i[0],i[2],i[4]))
            if not active: continue
            first = active[0]
            aliases = sorted({s for v in active for s in v[2:4] if s !=first[2]} | modern_aliases)
            place=[a,end-1,first[2],modern,x,y,zone,k,first[4],aliases]
            if rows and rows[-1][1]+1==a and rows[-1][2:]==place[2:]: rows[-1][1]=end-1
            else: rows.append(place)
        return rows

    with ThreadPoolExecutor(max_workers=14) as pool:
        rows=[row for batch in pool.map(process,chosen) for row in batch]
    apply_chinese_names(rows)
    lines=['// Derived from Pleiades contributors, CC BY 3.0. Each row cites its name record.',
           '// Pinned source and sampling procedure: tools/build_world_places.py.',
           'window.PLEIADES_PLACE_ROWS = [']
    lines.extend('  '+json.dumps(row, ensure_ascii=False, separators=(',', ':'))+',' for row in rows)
    output.write_text('\n'.join(lines)+'\n];\n', encoding='utf8',newline='\n')
    print(f'{len({row[7] for row in rows})} settlements, {len(rows)} name periods, {output.stat().st_size} bytes')


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache', type=Path, required=True)
    parser.add_argument('--output',type=Path,default=ROOT/'dist/globe/pleiades-places.js')
    args=parser.parse_args()
    build(args.cache,args.output)
