"""Build the interval layer from Cliopatria v0.2.2 (CC BY 4.0).

Run with Python 3 and Shapely 2.2.0:
  python tools/build_annual_boundaries.py [--archive path/to/cliopatria.geojson.zip]

FromYear and ToYear are inclusive source assignments, not annual surveys. Only
actual POLITY polygons intersecting the selected chronology are eligible. A
missing year is never filled by propagating the closest source record.
"""
import argparse
import hashlib
import io
import json
from collections import defaultdict
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

from shapely import make_valid, unary_union
from shapely.geometry import GeometryCollection, MultiPolygon, Point, Polygon, mapping, shape


REV = "04b4e06bb4cce4f4834a057efbd23d4453619256"
URL = f"https://raw.githubusercontent.com/Seshat-Global-History-Databank/cliopatria/{REV}/cliopatria.geojson.zip"
SHA256 = "20d8e38baf8ea958d149883bc9b8e10f72c703bfdc79cb655b4fe16534c2f003"
OUTPUT = Path(__file__).resolve().parents[1] / "dist/globe/annual-boundaries.js"

# Each limit is intersected with the geometry's own inclusive source interval.
# Xia remains archaeological only. A separately sourced Warring States layer
# covers 403–207 BCE; the visibly misplaced Wei and Chu outlines from the global
# atlas in that period would put Ji in Wei and Daliang in Chu.
# Names of homonymous States (Qin, Han, Yan etc.) follow source context.
RANGES = {
    "Shang Dynasty": [(-1600, -1047, "商")], "Zhou Dynasty": [(-1046, -771, "周")],
    "Eastern Zhou": [(-770, -404, "周王畿")], "Jin": [(-770, -404, "晋")],
    "Qin": [(-770, -451, "秦")], "Chu": [(-770, -404, "楚")],
    "Qi": [(-770, -404, "齐")], "Lu": [(-770, -404, "鲁")],
    "Song": [(-770, -404, "宋")], "Yan": [(-770, -404, "燕")],
    "Wey": [(-770, -404, "卫")], "Zheng": [(-770, -404, "郑")],
    "Chen": [(-770, -479, "陈")], "Cao": [(-770, -488, "曹")],
    "Wu": [(-770, -474, "吴")], "Yue": [(-770, -404, "越")],
    # The source's Cai polygon around Xinzheng is mislocated. Unmapped minor
    # states are preferable to filling their territories with fictitious borders.
    "Han Dynasty": [(-206, -203, "汉"), (-202, 5, "西汉"), (25, 189, "东汉")],
    "Western Chu": [(-206, -203, "西楚")],
    "Xin Dynasty": [(6, 8, "西汉"), (9, 22, "新")],
    "Nanyue": [(-204, -112, "南越"), (-111, -111, "西汉")],
    "Minyue": [(-206, -111, "闽越")],
    "Yuezhi": [(-403, -176, "月氏")], "Wusun": [(-206, 420, "乌孙")],
    "Xiongnu": [(-206, 47, "匈奴"), (48, 90, "北匈奴")],
    "Southern Xiongnu": [(48, 189, "南匈奴")], "Xianbei": [(25, 420, "鲜卑")],
    "Gojoseon": [(-206, -109, "卫氏朝鲜")], "Goguryeo": [(-37, 420, "高句丽")],
    "Cao Wei": [(220, 265, "曹魏")], "Shu Han": [(221, 262, "蜀汉")],
    "Eastern Wu": [(222, 279, "孙吴"), (280, 282, "西晋")],
    "Western Jin": [(265, 265, "曹魏"), (266, 315, "西晋"), (317, 419, "东晋"), (420, 420, "刘宋")],
    "Tuyuhun": [(285, 420, "吐谷浑")], "Rouran Khaganate": [(402, 420, "柔然")],
    "Former Zhao": [(304, 318, "汉赵"), (319, 328, "前赵")],
    "Cheng Han": [(304, 346, "成汉")], "Later Zhao": [(319, 350, "后赵")],
    "Former Yan": [(337, 369, "前燕")], "Former Liang": [(304, 375, "前凉")],
    "Former Qin": [(351, 393, "前秦")], "Later Qin": [(384, 416, "后秦")],
    "Later Yan": [(384, 406, "后燕")], "Western Yan": [(384, 393, "西燕")],
    "Southern Yan": [(398, 409, "南燕")], "Northern Yan": [(407, 420, "北燕")],
    "Western Qin": [(385, 399, "西秦"), (409, 420, "西秦")],
    "Later Liang": [(386, 402, "后凉")], "Southern Liang": [(397, 413, "南凉")],
    "Western Liang": [(400, 419, "西凉")], "Northern Liang": [(397, 420, "北凉")],
    "Northern Wei": [(386, 420, "北魏")], "Xia": [(407, 420, "夏")],
}

CHRONOLOGY = "https://www.locpg.gov.cn/zggq/2014-01/04/c_125956418.htm"
SIX_STATES = "https://assets.cambridge.org/97811070/20771/frontmatter/9781107020771_frontmatter.pdf"
YUE = "https://www.gdhmo.gov.cn/gaikuang/content/post_70419.html"
THREE = "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail5.html"
NOTES = [
    (-1600, -1047, "商代仅有时期势力范围，无法逐年确认控制线。", CHRONOLOGY),
    (-1046, -1001, "周初已代商，缺少覆盖这些年份的西周多边形。", CHRONOLOGY),
    (-1000, -771, "西周外缘为分封时期的概略重建。", CHRONOLOGY),
    (-770, -751, "东迁初期尚缺可用的诸侯疆域多边形。", CHRONOLOGY),
    (-750, -404, "春秋至战国初仅绘有资料的主要政权，小国及相邻都邑附近的线位误差较大。", CHRONOLOGY),
    (-206, -204, "楚汉混战中分封与年末实控有别；基本图层仅列可识别的主要势力。", CHRONOLOGY),
    (-111, -111, "据汉平南越纪年，将两块同年源多边形合绘为西汉。", YUE),
    (6, 8, "王莽尚未代汉，源图中的主要统治范围按年末国号标为西汉。", CHRONOLOGY),
    (23, 29, "新朝已经覆亡，统一完成前的中原地方控制线缺少足够资料。", CHRONOLOGY),
    (190, 223, "汉末割据时，基础图层缺少若干主要势力的年末控制线。", THREE),
    (265, 265, "按公历年末，此时曹魏仍存。魏晋禅代在公历266年。", THREE),
    (280, 282, "晋已灭吴；外围采用原始资料分列的同年吴、晋多边形合并。", THREE),
    (316, 316, "西晋亡、东晋尚未正式建立，南方晋系势力的年末范围待核。", CHRONOLOGY),
    (304, 420, "北方并立政权资料覆盖不齐，部分短期政权、争夺区缺少可核实边界。", SIX_STATES),
    (418, 420, "东晋末至刘宋初，关中争夺后的线位需据专题资料复核。", THREE),
]

COLORS = {"商":"#9ca67d","周":"#9ca67d","周王畿":"#9ca67d","秦":"#bc795e",
          "楚":"#90a788","齐":"#b9a25c","燕":"#94aba0","西汉":"#9ca67d","东汉":"#9ca67d",
          "曹魏":"#9ca67d","蜀汉":"#c19278","孙吴":"#8fa69a","东晋":"#9ca67d","西晋":"#9ca67d"}
PALETTE = ["#b6a66e","#a293a4","#aa897c","#b3a386","#98a4a6","#ad9871","#a29d7d","#9ca67d"]
ANCHORS = {"周":(111.6,35.2),"曹魏":(115.86,35.67),"蜀汉":(105.24,28.11),"孙吴":(114.15,26.87),
           "东晋":(113.1,28.5),"西晋":(112.7,33.5),"刘宋":(113.1,28.5)}


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def polygons(geom):
    if isinstance(geom, Polygon):
        yield geom
    elif isinstance(geom, (MultiPolygon, GeometryCollection)):
        for part in geom.geoms:
            yield from polygons(part)


def prepare(geom):
    valid = geom if geom.is_valid else make_valid(geom)
    return unary_union(list(polygons(valid)))


def geometry_record(shapes, label):
    # Validity is repaired before merging contemporaneous annexed territories.
    geom = unary_union(shapes).simplify(0.035, preserve_topology=True)
    parts = sorted(polygons(geom), key=lambda polygon: -polygon.area)
    simplified = MultiPolygon(parts) if len(parts) > 1 else parts[0]
    point = Point(ANCHORS[label]) if label in ANCHORS else None
    if point is None or not simplified.contains(point):
        point = parts[0].representative_point()
    # Rounding just the final coordinates preserves the original ring structure.
    def ring(points):
        return [[round(x, 4), round(y, 4)] for x, y in points]
    def polygon(coords):
        return [ring(points) for points in coords]
    obj = mapping(simplified)
    coords = obj["coordinates"]
    return ({"type":obj["type"], "coordinates":polygon(coords) if obj["type"] == "Polygon"
             else [polygon(part) for part in coords]}, [round(point.x, 3), round(point.y, 3)])


def build(archive):
    if hashlib.sha256(archive).hexdigest() != SHA256:
        raise ValueError("Archive does not match the pinned v0.2.2 source")
    # The pinned GeoJSON has one complete feature per line. Reading its properties
    # first avoids parsing coordinates for thousands of irrelevant features.
    regions = []
    with ZipFile(io.BytesIO(archive)).open("cliopatria.geojson") as inp:
        for line in inp:
            if not line.startswith(b'{ "type": "Feature",'):
                continue
            p = json.loads(line.split(b'"properties": ', 1)[1].split(b', "geometry"', 1)[0])
            eligible = RANGES.get(p["Name"], [])
            if p["Type"] != "POLITY":
                continue
            for lo, hi, label in eligible:
                start, end = max(lo, p["FromYear"]), min(hi, p["ToYear"])
                if start > end:
                    continue
                geometry = prepare(shape(json.loads(line.strip().rstrip(b','))["geometry"]))
                regions.append((start, end, label, p, geometry))
    # Same-name polygons are combined only for native subdivisions of one polity
    # or the documented Han–Nanyue and Jin–Wu annexations shown in NOTES.
    by_year = defaultdict(lambda: defaultdict(list))
    for i, (start, end, label, _, _) in enumerate(regions):
        for year in range(start, end + 1):
            if year:
                by_year[year][label].append(i)
    records, active, geometry_ids, geometries = [], {}, {}, []
    for year, groups in sorted(by_year.items()):
        for label, indices in groups.items():
            key = label, tuple(indices)
            previous = active.get(key)
            if previous and (previous["to"] == year - 1 or (previous["to"], year) == (-1, 1)):
                previous["to"] = year
                continue
            geom, center = geometry_record([regions[i][4] for i in indices], label)
            encoded = dump(geom)
            if encoded not in geometry_ids:
                geometry_ids[encoded] = len(geometries)
                geometries.append(encoded)
            sources = [regions[i][3] for i in indices]
            r = {"from":year, "to":year, "name":label, "color":COLORS.get(label, PALETTE[ord(label[0]) % len(PALETTE)]),
                 "label":center, "shape":geometry_ids[encoded],
                 "sourceName":" + ".join(p["Name"] for p in sources),
                 "sourceFrom":max(p["FromYear"] for p in sources), "sourceTo":min(p["ToYear"] for p in sources)}
            records.append(r)
            active[key] = r
    notes = [dict(zip(("from","to","text","source"), item)) for item in NOTES]
    text = ("// Generated by tools/build_annual_boundaries.py from Seshat Cliopatria v0.2.2 (CC BY 4.0).\n"
            "// Source: https://github.com/Seshat-Global-History-Databank/cliopatria/tree/" + REV + "\n"
            "window.ANNUAL_BOUNDARIES = (() => {\n  const geometries = [\n" + ",\n".join(geometries)
            + "\n  ];\n  const intervals = [\n" + ",\n".join(dump(r) for r in records)
            + "\n  ];\n  return intervals.map(({shape, ...record}) => ({...record, geometry: geometries[shape]}));\n})();\n"
            + "window.ANNUAL_BOUNDARY_NOTES = " + dump(notes) + ";\n")
    OUTPUT.write_text(text, encoding="utf-8", newline="\n")
    print(f"{len(records)} valid intervals, {len(geometries)} geometries, {len(by_year)} years with records")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive", type=Path)
    args = parser.parse_args()
    build(args.archive.read_bytes() if args.archive else urlopen(URL, timeout=90).read())
