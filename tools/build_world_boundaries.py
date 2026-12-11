"""Build the global interval layer (Python 3, Shapely 2, Node.js).

Run python tools/build_world_boundaries.py [--archive cliopatria.geojson.zip]
[--land ne_10m_land.geojson]. With no local paths the pinned inputs are fetched.
The existing, independently compiled East Asian atlas takes precedence.
"""
import argparse
import base64
import hashlib
import io
import json
import math
import subprocess
import zlib
from collections import defaultdict
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

import shapely
from shapely.geometry import Point, box, shape

from build_annual_boundaries import REV, SHA256, URL

ROOT = Path(__file__).resolve().parents[1]
NE_REV = "f1890d9f152c896d250a77557a5751a93d494776"
LAND = f"https://raw.githubusercontent.com/nvkelso/natural-earth-vector/{NE_REV}/geojson/ne_10m_land.geojson"
LAND_SHA = "1ac90796408bc6ad6911d69448485d3c4dbf2190370080368a09976e1c9f7416"
EARLIEST, LATEST, SCALE = -3400, 1644, 200
CLIO = f"https://github.com/Seshat-Global-History-Databank/cliopatria/tree/{REV}"
EGYPT = "https://www.metmuseum.org/essays/egypt-in-the-ptolemaic-period"
CAIRO = "https://www.egyptarch.gov.eg/sites/default/files/pdf/Books/agakhanBrochure.pdf#page=6"
CALIPHATE = "https://www.metmuseum.org/essays/the-art-of-the-abbasid-period-750-1258"
PERU = "https://countrystudies.us/peru/5.htm"
DELHI = "https://ebooks.inflibnet.ac.in/icp01/chapter/the-slave-dynasty-1206-1290/"

# Checked times limit the source extent; e.g. 1049 is a conservative end
# to a mid-eleventh-century reconstruction, not a precise dissolution date.
WINDOWS = {
    "Umayyad Caliphate": (661,749), "Abbasid Caliphate": (750,1257),
    "Kimek-Kipchak confederation": (800,1049), "Great Seljuk Empire": (1037,1193),
    "Mamluk Dynasty": (1206,1289), "Khalji Dynasty": (1290,1319),
    "Tughlaq Dynasty": (1320,1413), "Sayyid Dynasty": (1414,1450),
    "Lodi Dynasty": (1451,1525), "Achaemenid Empire": (-550,-332),
}

# These polity identities and their sieges/uncertain intervals are owned by
# the regional atlas. An international source must not reinstate a claimant that
# the regional chronology deliberately removed (e.g. its 1644 Ming polygon).
REGIONAL = set("""
Cai|Cao|Cao Wei|Changshan|Chen|Chen Dynasty|Cheng Han|Chu|Dai|Eastern Wei|Eastern Wu|Eastern Zhou|
Eighteen Kingdoms|Former Jin|Former Liang|Former Qin|Former Shu|Former Yan|Former Zhao|Ganzhou Kingdom|
Gao Kaidao|Great Jin|Han|Han Dynasty|Hán|Jiaodong Kingdom|Jin|Jingnan|Jiujiang|Kingdom of Dali|
Kingdom of Henan|Later Han|Later Jin|Later Jin Dynasty|Later Liang|Later Liang Dynasty|Later Qin|Later Shu|
Later Tang|Later Western Liang|Later Yan|Later Zhao|Later Zhou|Liang Dynasty|Liao Dynasty|Liaodong|
Linjiang|Liu Song Dynasty|Lu|Min|Ming Dynasty|Minyue|Nanyue|Nanzhao|Northern Han|Northern Liang|
Northern Qi|Northern Song|Northern Wei|Northern Yan|Northern Yuan|Northern Zhou|Protectorate of the Western Regions|
Qi|Qi Kingdom|Qin|Qin Dynasty|Shang Dynasty|Shu Han|Shun Dynasty|Song|Southern Chu|Southern Han|
Southern Liang|Southern Qi|Southern Song|Southern Tang|Southern Wu|Southern Xiongnu|Southern Yan|Sui Dynasty|
Tang Dynasty|Teng|Tuyuhun|Wei|Western Chu|Western Jin|Western Liang|Western Qin|Western Wei|Western Xia|
Western Yan|Wey|Wu|Wusun|Wuyue|Xia|Xia Dynasty|Xianbei|Xin Dynasty|Xiongnu|Xu|Yan|Yan Kingdom|Yin|
Yong|Yuan Dynasty|Yue|Yuezhi|Zhao|Zheng|Zhongshan|Zhou Dynasty|Zhu
""".replace("\n", "").split("|"))

# These describe a culture, a migration or a broad ethnic distribution. Their
# limits would be misleading on a political layer. City-state groupings with
# attested political units are shown explicitly as groups below.
UNMAPPED = set("""
Classic Veracruz Culture|Indus Valley Civilization|Minoan civilization|Olmec Civilization|Zapotec Civilization|
Greek Dark Ages|Viking settlements|Tibetans|Tibet|Puebloans - Chaco Regional System|
Puebloans - Aztec Regional System|Mycenaean Greece|Brythons|Norse|Nalyvaiko Uprising|Greek Colonies|
Phoenician Colonies|Jesuit Reducciones
""".replace("\n", "").split("|"))
ALIASES = {
    "Goguryeo": ["高句丽"], "Gojoseon": ["卫氏朝鲜","古朝鲜"], "Joseon": ["朝鲜"], "Goryeo": ["高丽"],
    "Balhae": ["渤海","震国"], "Tibetan Empire": ["吐蕃"], "Rouran Khaganate": ["柔然"],
    "Göktürk Khaganate": ["突厥"], "Eastern Göktürks": ["东突厥","突厥"], "Western Göktürks": ["西突厥"],
    "Uyghur Khaganate": ["回鹘","回纥"], "Kara-Khitans": ["西辽"], "Chagatai Khanate": ["察合台汗国"],
    "Qocho Kingdom": ["高昌回鹘"], "Yenisei Kyrgyz": ["黠戛斯"],
}
GROUP_NOTE = "这一分区包括多个政治中心。"
NOTES = {
    name: GROUP_NOTE for name in ("Sumerian City-States","Mayan City-States","Later Mayan City-States",
       "Greek City-States","Pyu City-States","Warring States Japan","Holy Roman Empire Minor States",
       "Neo-Hittite states","Shan States","Ceylon kingdoms","Early Balinese Kingdoms","Italian City-States",
       "Thuringian states","Scandinavian minor kingdoms","Mahajanapadas")
}
NOTES["English Colonial Empire"] = NOTES["Portuguese Colonies"] = NOTES["Spanish Empire"] = (
    "图中包括殖民据点及其声索的地区。"
)
NOTES["Kimek-Kipchak confederation"] = "部族联盟约在11世纪中叶解体。"
NOTES["Macedonian Empire"] = "亚历山大东征期间，埃及和东方新征服的地区归入马其顿。"
ISLANDS = [
    ("Saudeleur Dynasty", "绍德勒王朝", 1200, 1500, [(158.20,6.87),(158.33,6.85)],
     "https://whc.unesco.org/en/list/1503/","联合国教科文组织 · 南马都尔",
     "约1200至1500年。依据南马都尔遗址与岛上传承，以波纳佩本岛为政权核心范围；海岸取自 Natural Earth。"),
    ("Tuʻi Tonga", "汤加酋邦", 1300, 1644, [(-175.19,-21.17)],
     "https://doi.org/10.1073/pnas.1406165111","Clark 等 · 古代汤加国家考古研究",
     "约14世纪起的汤加政治中心。只绘汤加塔布本岛；海上交流和贡赋所及岛群另有各自首领。海岸取自 Natural Earth。"),
]


def verified(path, url, expect):
    data = path.read_bytes() if path else urlopen(url, timeout=100).read()
    if hashlib.sha256(data).hexdigest() != expect:
        raise ValueError(f"Source checksum mismatch: {url}")
    return data


def regional_periods():
    # No dependency on the integrated history.js or on this generator's output.
    # A bounding longitude, not the regional polygon coordinates, defines the
    # editorial seam of the western Mongol extension.
    script = """
global.window={};
for(const asset of ['atlas-data','globe/annual-boundaries','globe/qin-boundaries','globe/later-boundaries','globe/dated-corrections']) require('./dist/'+asset+'.js');
const result=[], limits=new WeakMap();
for(let y=-3400;y<=1644;y++) {
  if(!y) continue;
  const regional=y>420?window.laterAtlasAt(y):window.annualControlAt(y)||window.periodAtlasAt(y);
  const rs=regional?.regions || window.ANNUAL_BOUNDARIES.filter(r=>r.from<=y&&y<=r.to);
  const m=rs.find(r=>r.name==='大蒙古国'||r.name==='元');
  if(m&&!limits.has(m.geometry)){
    let west=180;const p=m.geometry.type==='Polygon'?[m.geometry.coordinates]:m.geometry.coordinates;
    for(const poly of p)for(const [x] of poly[0])west=Math.min(west,x);
    limits.set(m.geometry,west);
  }
  result.push([y,rs.map(r=>r.name),m?[m.name,limits.get(m.geometry)]:null]);
}
process.stdout.write(JSON.stringify(result));
"""
    raw = subprocess.check_output(["node","-e",script], cwd=ROOT, encoding="utf-8")
    return {y:(set(names), mongol) for y,names,mongol in json.loads(raw)}


def polygons(geometry):
    if geometry.geom_type == "Polygon" and not geometry.is_empty:
        yield geometry
    elif geometry.geom_type in ("MultiPolygon", "GeometryCollection"):
        for part in geometry.geoms:
            yield from polygons(part)


def draw_shape(g, max_tolerance=.085):
    if not g.is_valid:
        g = shapely.make_valid(g)
    # Use finer detail for e.g. maritime republics, city states and Pacific
    # islands than for continental empires. Keep holes and disconnected islands.
    s = g.simplify(min(max_tolerance, max(.004, math.sqrt(g.area)/170)), preserve_topology=True)
    s = shapely.set_precision(s, 1/SCALE)
    parts = sorted(polygons(s), key=lambda p:-p.area)
    if not parts:
        return None
    point = parts[0].representative_point()
    label = [round(point.x,3),round(point.y,3)]
    return parts,label


def varint(n):
    while n >= 128:
        yield (n & 127) | 128
        n >>= 7
    yield n


def ring_key(ring):
    # The closing point is implicit. Rotation and winding do not change an
    # even-odd filled shape. Normalizing them shares coastlines between records.
    coords = [(round(x*SCALE),round(y*SCALE)) for x,y in list(ring.coords)[:-1]]
    i = min(range(len(coords)), key=coords.__getitem__)
    seq = coords[i:]+coords[:i]
    if seq[-1] < seq[1]:
        seq = [seq[0],*reversed(seq[1:])]
    raw = bytearray()
    x = y = 0
    for u,v in seq:
        for delta in (u-x,v-y):
            raw.extend(varint(delta*2 if delta>=0 else -delta*2-1))
        x,y = u,v
    return base64.b64encode(raw).decode("ascii")


def periods(name, start, end, locals_by_year):
    if name not in ALIASES and name != "Mongol Empire":
        return [(start,end,None)]
    runs = []
    for y in range(start,end+1):
        if not y:
            continue
        existing,mongol = locals_by_year[y]
        if any(alias in existing for alias in ALIASES.get(name,())):
            continue
        limit = None
        if name == "Mongol Empire":
            if not mongol:
                continue
            limit = (mongol[1],mongol[0] if y<1260 else None)
        if runs and runs[-1][1]+1==y and runs[-1][2]==limit:
            runs[-1][1]=y
        else:
            runs.append([y,y,limit])
    return runs


def js(data):
    return json.dumps(data,ensure_ascii=False,separators=(",",":"))


def build(archive, land):
    labels = dict(line.split("\t",1) for line in (ROOT/"tools/world-polity-names.tsv").read_text(encoding="utf8").splitlines()
                  if line and not line.startswith("#"))
    local = regional_periods()
    groups, rings, shapes, by_id = {}, {}, {}, defaultdict(list)
    combine = defaultdict(list)
    special = {
        ("Kimek-Kipchak confederation",""):{"chronologySourceUrl":"https://unesdoc.unesco.org/ark:/48223/pf0000111664"},
        ("Mamluk Dynasty",""):{"chronologySourceUrl":DELHI},
        ("Abbasid Caliphate",""):{"chronologySourceUrl":CALIPHATE},
        ("Fatimid Caliphate",""):{"chronologySourceUrl":CAIRO,
            "scopeNote":"969年，法蒂玛王朝进入埃及并创建开罗。"},
        ("Inca Empire",""):{"chronologySourceUrl":PERU,
            "scopeNote":"1533年11月，西班牙军队进入库斯科。"},
        ("Macedonian Empire",""):{"chronologySourceUrl":EGYPT},
        ("Early Lý Dynasty",""):{
            "overlayLocal":True, "scopeNote":"万春国在红河流域立国。隋军于602年重新占领该地。",
            "chronologySourceUrl":"https://scov.gov.vn/dat-nuoc-con-nguoi/tom-tat-bien-nien-su-vn/vii.-nha-tien-ly-va-nha-trieu-58-nam-544-602-quoc-hieu-van-xuan-kinh-do-long-bien.html"},
        ("Kathmandu",""):{
            "overlayLocal":True, "scopeNote":"马拉政权以加德满都谷地为核心，后期谷地分属几个王国。",
            "chronologySourceUrl":"https://academic.oup.com/book/56088/chapter-abstract/442703846"},
    }

    def record(name, chinese, qid, wf, wt, geom, area, suffix="", local_name=None):
        compiled = draw_shape(geom)
        if not compiled:
            return
        if not chinese:
            raise ValueError(f"Missing Chinese polity label for {name!r} in tools/world-polity-names.tsv")
        parts, anchor = compiled
        source_key=(name,suffix)
        if source_key not in groups:
            groups[source_key]=[len(groups),chinese,qid,local_name]
        encoded=[]
        for part in parts:
            ids=[]
            for ring in (part.exterior,*part.interiors):
                key=ring_key(ring)
                ids.append(rings.setdefault(key,len(rings)))
            encoded.append(tuple(ids))
        shape_id=shapes.setdefault(tuple(encoded),len(shapes))
        by_id[source_key].append([wf,wt,shape_id,*anchor,round(area)])

    with ZipFile(io.BytesIO(archive)).open("cliopatria.geojson") as f:
        for line in f:
            if not line.startswith(b'{ "type": "Feature",'):
                continue
            prop=json.loads(line.split(b'"properties": ',1)[1].split(b', "geometry"',1)[0])
            name=prop["Name"]
            if (prop["Type"]!="POLITY" or prop["FromYear"]>LATEST or prop["ToYear"]<EARLIEST
                    or name.startswith("(") or name in REGIONAL or name in UNMAPPED):
                continue
            lower,upper=WINDOWS.get(name,(EARLIEST,LATEST))
            start,end=max(lower,prop["FromYear"]),min(upper,prop["ToYear"])
            if start>end:
                continue
            original=shape(json.loads(line.strip().rstrip(b","))["geometry"])
            if name=="Inca Empire" and start<1533:
                end=min(end,1532) # Capture of Cuzco in November 1533.
            if name=="Abbasid Caliphate" and end==969 and original.covers(Point(31.25,30.04)):
                end=968 # The source's full Egyptian frontier is not valid after the Fatimid conquest.
            intervals=periods(name,start,end,local)
            for a,b,seam in intervals:
                g=original
                current=name
                label=labels.get(name)
                suffix=""
                local_name=None
                area=prop["Area"]
                qid=prop["Wikidata"]
                if name=="Kathmandu":
                    label="加德满都谷地马拉政权"
                if name=="Early Lý Dynasty":
                    label="万春国"
                if name=="Tokugawa Shogunate" and a<1603:
                    # Sekigahara precedes Ieyasu's appointment as shogun.
                    current="Tokugawa domain"
                    label="德川氏领地"
                    special[(current,"")]={"scopeNote":"德川家康已占优势，1603年受任征夷大将军后正式开幕。",
                                    "chronologySourceUrl":"https://www.nps.gov/gett/learn/historyculture/sekigahara-timeline.htm"}
                    if b>=1603:
                        record(name,labels[name],qid,1603,b,g,area)
                        b=1602
                if name=="Ptolemaic Kingdom":
                    if b<=-324:
                        current,label,qid="Macedonian Empire",labels["Macedonian Empire"],"Q83958"
                    elif a<=-306:
                        record(name,"托勒密埃及总督辖地",qid,a,min(-306,b),g,area,"satrap")
                        a=max(a,-305)
                    elif a>=-30:
                        current,label,qid="Roman Republic",labels["Roman Republic"],"Q17167"
                if seam:
                    west,local_name=seam
                    if g.bounds[0]>=west:
                        continue
                    g=shapely.intersection(shapely.make_valid(g),box(-180,-90,west,90))
                    if g.is_empty or not g.area:
                        continue
                    area*=g.area/original.area
                    suffix="west" if local_name else "khanates"
                    label=local_name or "蒙古诸汗国（合绘）"
                    special[(name,suffix)]={"scopeNote":"东亚专题与全球图层在本期专题图的西界衔接。"
                            + ("轮廓补充蒙古西部范围。" if local_name else "西方诸汗国在图中合绘。")}
                if name=="Roman Empire" and a < -27:
                    # Actium (31 BCE) is the source's boundary. Octavian became
                    # Augustus in 27 BCE; retain the territorial evidence.
                    combine[("Roman Republic",a,min(b,-28),"Q17167")].append((g,area))
                    a=max(a,-27)
                if name=="Inca Empire" and a==1534:
                    # The 1534–39 atlas extent would paint Cuzco as Inca after
                    # its Spanish capture. No contemporary rural boundary here.
                    continue
                if name=="Inca Empire" and a>=1540:
                    label="比尔卡班巴印加政权"
                    suffix="vilcabamba"
                    special[(name,suffix)]={"scopeNote":"图源所示为比尔卡班巴残存政权，西班牙占领后的库斯科另属。",
                                            "chronologySourceUrl":PERU}
                if a<=b:
                    if current in ("Macedonian Empire","Roman Republic"):
                        combine[(current,a,b,qid)].append((g,area))
                    else:
                        record(current,label,qid,a,b,g,area,suffix,local_name)

    # Territories reidentified on the same source slice (e.g. Egypt and the
    # Macedonian homeland under Alexander) are a single selectable polity.
    for (name,a,b,qid),parts in combine.items():
        g=shapely.union_all([shapely.make_valid(p) for p,_ in parts])
        record(name,labels[name],qid,a,b,g,sum(area for _,area in parts))

    islands=[p for feature in json.loads(land)["features"] for p in polygons(shape(feature["geometry"]))]
    for name,label,a,b,targets,link,source,note in ISLANDS:
        selected=[]
        for lon,lat in targets:
            found=[p for p in islands if p.covers(Point(lon,lat))]
            if found:
                selected.extend(found)
        if not selected:
            raise ValueError(f"Missing source island: {name}")
        g=shapely.union_all(selected)
        # Approximate area is used only to order labels; never infer extent from it.
        area=g.area*12350*math.cos(math.radians(targets[0][1]))
        record(name,label,"",a,b,g,area)
        special[(name,"")]={"source":source,"sourceUrl":link,"scopeNote":note,"zone":"oceania",
                            "license":"Natural Earth · 公有领域","licenseUrl":"https://www.naturalearthdata.com/about/terms-of-use/"}

    entity_table=[]
    intervals=[]
    for (name,suffix),(idx,label,q,local_name) in groups.items():
        extra=dict(special.get((name,suffix),{}))
        if local_name:
            extra["localName"]=local_name
        if name in NOTES:
            extra["scopeNote"]=NOTES[name]
        if NOTES.get(name)==GROUP_NOTE or suffix=="khanates":
            extra["groupedPolities"]=True
        if suffix:
            extra["idSuffix"]=suffix
        entity_table.append([name,label,q,extra] if extra else [name,label,q])
        rows=sorted(by_id[(name,suffix)])
        last=None
        for a,b,geometry,x,y,area in rows:
            if last and a==last[1]+1 and [geometry,x,y,area]==last[3:]:
                last[1]=b
            else:
                last=[a,b,idx,geometry,x,y,area]
                intervals.append(last)
    intervals.sort()
    code = f"""// Generated by tools/build_world_boundaries.py. Seshat Cliopatria v0.2.2 (CC BY 4.0).
// Source: {CLIO}. Simplified and dated by 舆时. Names adapted from Wikidata (CC0).
// Pacific island cores: Clark et al. 2014 and UNESCO Nan Madol; Natural Earth v5.1.2 (public domain) shorelines.
(() => {{
  'use strict';
  const sourceUrl = {js(CLIO)};
"""
    emit_layer(code, entity_table, rings, shapes, intervals, "worldRegionsAt", EARLIEST, LATEST,
               ROOT/"dist/globe/world-boundaries.js")


def emit_layer(code, entity_table, rings, shapes, intervals, api, earliest, latest, target):
    def table(name,data):
        return f"  const {name} = [\n"+",\n".join(js(x) for x in data)+"\n  ];\n"
    code+=table("entities",entity_table)+table("encoded",rings)+table("shapes",shapes)+table("periods",intervals)
    runtime="""  const ringCache = new Map(), geometryCache = new Map();
  function ringAt(id) {
    if (ringCache.has(id)) return ringCache.get(id);
    const bytes = atob(encoded[id]), ring = [];
    let pos = 0, lon = 0, lat = 0;
    function delta() {
      let u = 0, shift = 0, b;
      do { b = bytes.charCodeAt(pos++); u += (b & 127) << shift; shift += 7; } while (b & 128);
      return u & 1 ? -(u+1)/2 : u/2;
    }
    while (pos < bytes.length) { lon += delta(); lat += delta(); ring.push([lon/200, lat/200]); }
    ring.push(ring[0]);
    ringCache.set(id, ring);
    return ring;
  }
  function geometryAt(id) {
    if (!geometryCache.has(id)) {
      const p = shapes[id].map(poly => poly.map(ringAt));
      geometryCache.set(id, p.length===1 ? {type:'Polygon',coordinates:p[0]} : {type:'MultiPolygon',coordinates:p});
    }
    return geometryCache.get(id);
  }
  const palette = ['#d3a073','#aab77d','#ad98b1','#d0b071','#97acba','#b4909d','#8da998','#b9a595'];
  const slices = periods.map(([from,to,entity,shape,x,y,areaKm2]) => {
    const [originalName,name,wikidata,extra] = entities[entity];
    const id = 'world:'+originalName+(extra?.idSuffix ? ':'+extra.idSuffix : '');
    return {id,world:true,name,originalName,wikidata,from,to,areaKm2,label:[x,y],color:palette[entity%palette.length],
      source:'Seshat · Cliopatria v0.2.2',sourceUrl,license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',
      ...extra, get geometry(){return geometryAt(shape);}};
  });
  const centuries = new Map(), changes = new Set();
  for (const r of slices) {
    changes.add(r.from);
    if (r.to < 1644) changes.add(r.to===-1 ? 1 : r.to+1);
    for (let c=Math.floor(r.from/100); c<=Math.floor(r.to/100); c++) {
      if(!centuries.has(c)) centuries.set(c,[]);
      centuries.get(c).push(r);
    }
  }
  for (const bucket of centuries.values()) bucket.sort((a,b)=>b.areaKm2-a.areaKm2);
  const empty = Object.freeze([]);
  function worldRegionsAt(year) {
    if (!Number.isInteger(year) || !year || year < -3400 || year > 1644) return empty;
    return (centuries.get(Math.floor(year/100)) || empty).filter(r=>r.from<=year && year<=r.to);
  }
  worldRegionsAt.changeYears = [...changes].filter(y=>y!==0).sort((a,b)=>a-b);
  const polityLabels=new Map(entities.filter(row=>!row[3]?.idSuffix).map(([key,label])=>[key,label]));
  worldRegionsAt.labelFor = key => polityLabels.get(key);
  window.worldRegionsAt = worldRegionsAt;
})();
"""
    code+=runtime.replace("worldRegionsAt",api).replace("r.to < 1644",f"r.to < {latest}").replace(
        "year < -3400 || year > 1644", f"year < {earliest} || year > {latest}")
    target.write_text(code,encoding="utf8",newline="\n")
    print(f"{len(entity_table)} identities, {len(intervals)} intervals, {len(shapes)} shapes, {len(rings)} rings; "
          f"{target.stat().st_size:,} bytes ({len(zlib.compress(code.encode(),9)):,} compressed)")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive",type=Path)
    parser.add_argument("--land",type=Path)
    args=parser.parse_args()
    build(verified(args.archive,URL,SHA256),verified(args.land,LAND,LAND_SHA))
