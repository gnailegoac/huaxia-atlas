"""Generate dated, regional Eastern Han / Three Kingdoms control polygons.

Requires Python 3 and Shapely 2.1+ (GEOS 3.12+). Run from any directory.
Optional --inputs DIR reads three.json and land.json from a local download cache.
The public research layers are adapted under CC BY-SA 4.0. See the generated
attribution and the cited data release. No executable code from the source is used.
"""
import argparse
import hashlib
import json
import urllib.request
from collections import defaultdict
from pathlib import Path

from shapely import coverage_simplify
from shapely.geometry import Polygon, box, shape
from shapely.ops import unary_union

BASE = Path(__file__).resolve().parents[1]
ATLAS = 'https://swordandstate.com/history-open/atlas.json'
LAND = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_land.geojson'
SOURCES = {
    'three.json': (ATLAS, '8e9ce98e60238751540afe02a96e99f6491231de0206b7fd85774887795d8fdd'),
    'land.json': (LAND, 'e874b27a51d146452be360cafb3cc50c86001074a67d534113e6534682f9826b'),
}
NAMES = dict(
    han='汉廷', yellow='黄巾', liang='凉州诸部', hansui='韩遂等', mateng='马腾', machao='马超',
    dong='董卓', liguo='李傕、郭汜', hanfu='韩馥', gaogan='高干', zhangyang='张杨部',
    yuanshao='袁绍', yuanshang='袁尚', yuantan='袁谭', gongsunzan='公孙瓒', liuyu='刘虞',
    liaodong='辽东公孙氏', liudai='刘岱', caocao='曹操', caopi='曹丕', wei='曹魏', liucong='刘琮',
    kongrong='孔融', taoqian='陶谦', liubei='刘备', shu='蜀汉', lubu='吕布', yuanshu='袁术',
    liubiao='刘表', liuyan='刘焉', liuzhang='刘璋', zhanglu='张鲁', zhangxiu='张绣',
    liuyou='刘繇', wanglang='王朗', sunce='孙策', sunquan='孙权', wu='孙吴', shixie='交州士氏',
    south='南中诸部', mengda='孟达', guanqiu='毌丘俭、文钦', zhuge='诸葛诞', luoxian='罗宪守军',
    jiaozhirebels='交趾吏民', guoma='郭马', jin='西晋',
)
# The compilation uses the year of the historical Chinese lunar month. These
# particular winter transfers have independent Western-year dates. Other
# transfers possibly straddling January 1 are withheld locally until resolved.
# Cambridge History of China II, de Crespigny, chs. 2-4 (263, 266); SGZ 7,
# Lü Bu, Xiapi on Jian'an 3/12 guiyou (February 199).
DATED_WINTER = {'198-12-42': 199, '263-11-107': 263, '265-12-111': 266}
# The two schematic sectors extend across the attested Goguryeo capital at
# Ji'an and its regional territory. Omit those complete source sectors; the
# separately licensed Jiangshan Goguryeo sheet is displayed without alteration.
# No Jiangshan geometry is copied into, or used to trace, the CC BY-SA shapes.
OMITTED_SECTORS = {'xuantu', 'lelang'}


def load_input(file, folder):
    url, digest = SOURCES[file]
    if folder:
        raw = (folder / file).read_bytes()
    else:
        with urllib.request.urlopen(url, timeout=60) as response:
            raw = response.read()
    if hashlib.sha256(raw).hexdigest() != digest:
        raise ValueError(f'Unexpected source revision for {file}; review before updating.')
    return json.loads(raw)


def land_zones(data, natural_earth):
    bounds, width, height = data['bounds'], data['w'], data['h']
    west, east, north, south = (bounds[key] for key in ('west', 'east', 'north', 'south'))
    def coordinates(p):
        return west + p[0] * (east - west) / width, north - p[1] * (north - south) / height
    study = box(west - 1, south - 1, east + 1, north + 1)
    shores = unary_union([shape(f['geometry']).intersection(study) for f in natural_earth['features']]).simplify(.025)
    zones = [Polygon([coordinates(p) for p in r['polygon']]) for r in data['regions']]
    # Simplify the shared polygon coverage once, so neighboring sides match.
    simplified = coverage_simplify(zones, .055)
    return {r['id']: p.intersection(shores) for r, p in zip(data['regions'], simplified)}


def affected(spec, owners):
    ids = set()
    for token in spec.split():
        if token.startswith('@'):
            ids.update(region for region, holder in owners.items() if holder == token[1:])
        else:
            if token not in owners:
                raise ValueError(f'Unknown control zone {token}')
            ids.add(token)
    return ids


def year_end(year, data):
    owners = dict.fromkeys((r['id'] for r in data['regions']), 'han')
    uncertain = set()
    for event in data['events']:
        start, end = event['start'], event['end']
        start_year = int(start.split('-')[0])
        end_year, end_month = map(int, end.split('-'))
        western_year = DATED_WINTER.get(event['id'])
        if start_year > year or (western_year is not None and western_year > year):
            continue
        before = owners.copy()
        confirmed = western_year <= year if western_year is not None else end_year < year or (
            end_year == year and end_month <= 10)
        for holder, spec in event['changes'].items():
            ids = affected(spec, before)
            if confirmed:
                owners.update(dict.fromkeys(ids, holder))
                if event.get('activity'):
                    uncertain.update(ids)
                else:
                    uncertain.difference_update(ids)
            else:
                # Partial information: assigning the entire region to either
                # side would turn an uncertain date into a definite frontier.
                uncertain.update(ids)
        if confirmed:
            uncertain.update(event.get('uncertain', []))
    groups = defaultdict(list)
    for region, holder in owners.items():
        if region in uncertain or region in OMITTED_SECTORS:
            continue
        # Sun Quan's Huangwu era, 222; he assumed the imperial title in 229.
        if holder == 'sunquan' and year >= 222:
            holder = 'wu'
        groups[holder].append(region)
    return groups


def geometry_record(polygon, holder, factions):
    parts = polygon.geoms if hasattr(polygon, 'geoms') else [polygon]
    polygons = sorted((p for p in parts if p.geom_type == 'Polygon' and p.area > .005),
                      key=lambda p: p.area, reverse=True)
    if not polygons:
        return None
    def ring(r):
        points = []
        for x, y in r.coords:
            xy = [round(x, 3), round(y, 3)]
            if not points or points[-1] != xy:
                points.append(xy)
        return points
    coordinates = [[ring(p.exterior)] + [ring(h) for h in p.interiors if Polygon(h).area > .005]
                   for p in polygons]
    point = polygons[0].representative_point()
    return {'name': NAMES[holder], 'color': factions[holder]['color'],
            'label': [round(point.x, 3), round(point.y, 3)],
            'geometry': {'type': 'MultiPolygon', 'coordinates': coordinates}}


def build(folder):
    atlas = load_input('three.json', folder)
    zones = land_zones(atlas, load_input('land.json', folder))
    forms, ids, changes = [], {}, []
    for year in range(180, 281):
        layers = []
        for holder, members in sorted(year_end(year, atlas).items()):
            key = holder, tuple(sorted(members))
            if key not in ids:
                record = geometry_record(unary_union([zones[k] for k in members]), holder, atlas['factions'])
                if not record:
                    continue
                ids[key] = len(forms)
                forms.append(record)
            layers.append(ids[key])
        if not changes or changes[-1][1] != layers:
            changes.append([year, layers])
    source = '''// Regional history compilation: MC Production / Sword & State (CC BY-SA 4.0).
// Geographic conversion, coastline clipping, annual aggregation, and translated names
// are distributed under the same licence: https://creativecommons.org/licenses/by-sa/4.0/
// Historical books in the public domain. Transcription contributors: Chinese Wikisource;
// original source links and credits: https://swordandstate.com/history-open/atlas.json
// Geographic inputs: Natural Earth (public domain), SRTM / ASTER via AWS Terrain Tiles.
// Scope and attribution: https://swordandstate.com/history-open/LICENSE.txt
// The schematic Xuantu / Lelang sectors are omitted. Independent neighbouring
// polity sheet: Jiangshan Atlas (DeanChensj), after aourednik/historical-basemaps,
// GPL-3.0. The neighbouring sheet is referenced from qin-boundaries.js and
// retains its own source and licence shown in the map's attribution.
// Generated by tools/build-dated-controls.py.
(() => {
  const forms = FORMS;
  const changes = CHANGES;
  const source = 'MC Production《兵国志》汉末三国历史地图';
  const sourceUrl = 'https://swordandstate.com/zh-hans/three-kingdoms/history-atlas/';
  window.annualControlAt = year => {
    if (!Number.isInteger(year) || year < 180 || year > 280) return null;
    const next = changes.findIndex(([start]) => start > year);
    const [from, indices] = changes[next === -1 ? changes.length - 1 : next - 1];
    const to = next === -1 ? 280 : changes[next][0] - 1;
    const regions = indices.map(index => forms[index]);
    const neighbour = window.periodAtlasAt?.(year);
    const goguryeo = neighbour?.regions.find(region => region.name === '高句丽');
    const additionalBoundarySources = [];
    if (goguryeo) {
      regions.push(goguryeo);
      additionalBoundarySources.push({
        source: '高句丽 · ' + neighbour.source, sourceUrl: neighbour.sourceUrl,
        license: neighbour.license, licenseUrl: neighbour.licenseUrl
      });
    }
    return {from, to, regions, source, sourceUrl, additionalBoundarySources, license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      coverageLabel: '年末势力分区 · 局部重建',
      note: '按史籍记载的年末控制者合并概略分区。范围外、仅见活动和归属未定地区留白。玄菟、乐浪与带方的分区外缘有争议，省略该两幅分区。兵国志分区经配准和现代海岸裁切，按 CC BY-SA 4.0 发布。' +
        (goguryeo ? '高句丽单独采用江山时序的分期图，沿用 GPL-3.0。' : '')};
  };
  window.annualControlAt.changeYears = Object.freeze(changes.map(([start]) => start));
})();
'''
    pack = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    output = BASE / 'dist' / 'globe' / 'dated-corrections.js'
    output.write_text(source.replace('FORMS', pack(forms)).replace('CHANGES', pack(changes)), encoding='utf-8')
    print(f'{len(forms)} distinct named geometries, {len(changes)} annual configurations, {output.stat().st_size:,} bytes.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--inputs', type=Path)
    build(parser.parse_args().inputs)
