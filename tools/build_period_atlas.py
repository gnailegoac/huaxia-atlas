"""Build only the independently licensed Jiangshan *polity* layer for the historical globe.

Run: python -m pip install "shapely>=2,<3"
     python tools/build_period_atlas.py [--cache DIRECTORY]

Input data, derived geometry, and this generator: GPL-3.0. See the copy included
at dist/assets/licenses/Jiangshan-GPL-3.0.txt. No CHGIS prefecture, province or
other administrative-division geometry is read into the output.
"""

import argparse
import json
import tempfile
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path

import shapely
from shapely.geometry import Point, mapping, shape
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[1]
REVISION = "9690dfee63af2c40200ee17267f84893657cb0bc"
REPO = "https://github.com/DeanChensj/jiangshan-map"
RAW = f"https://raw.githubusercontent.com/DeanChensj/jiangshan-map/{REVISION}/"
LICENSE = "https://www.gnu.org/licenses/gpl-3.0.html"
DYNASTIES = {"zhanguo", "qin", "xihan", "donghan", "sanguo", "xijin", "dongjin", "nanbei"}

# Only nearby, individually identifiable political neighbours are imported.
# In particular, pre-Qin geographic terms for the southern Yue peoples are
# not converted to the later kingdoms of Nanyue and Minyue.
NEIGHBOURS = {"匈奴", "吐谷浑", "南越", "闽越", "北匈奴", "高句丽"}
PALETTE = ["#b78266", "#7d9895", "#a38aa4", "#b2a56e", "#91a17e", "#a58c74", "#9a969f"]
COLORS = {
    "秦": "#bc795e", "韩": "#a09765", "赵": "#a5899f", "楚": "#739c85", "齐": "#a99573",
    "蜀汉": "#c19278", "曹魏": "#9ca67d", "孙吴": "#8fa69a", "东晋": "#9aa984",
    "西晋": "#9aa984", "西汉": "#af926e", "东汉": "#b0946c", "燕": "#819a9b",
}
NAMES = {
    "新（王莽）": "新", "更始（汉）": "更始", "楚（张楚 · 怀王）": "楚",
    "楚（怀王 · 项羽）": "楚", "西楚（项羽）": "西楚", "汉（刘邦）": "汉",
    "南越（赵佗）": "赵佗", "成家（公孙述）": "成家", "胡夏": "夏",
    "公孙氏（辽东）": "辽东公孙氏", "南匈奴（内附）": "南匈奴",
}
SOURCE_NOTE = "采用《江山时序》按史籍整理的政权分期轮廓，边地及同一阶段内的地方争夺仅可作概略判断。"
CHANGAN = "https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923612271781799.pdf#page=44"
GONGSUN_YUAN = "https://zh.wikisource.org/wiki/三國志/卷08#公孫淵"
# The 384–385 Chang'an siege chronology comes from the Xi'an gazetteer.
# https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923625160882829.pdf#page=67
# The changes of control around Guzang come from the Minqin gazetteer.
# https://www.gsdfszw.org.cn/gsxz/wws_271/mqx/201708/P020171013370237811404.pdf#page=54


def fetch(path, dest):
    if not dest.exists():
        req = urllib.request.Request(RAW + path, headers={"User-Agent": "historical-atlas-data-builder"})
        with urllib.request.urlopen(req, timeout=50) as response:
            data = response.read()
        dest.write_bytes(data)
    return dest


def load_periods(cache):
    source = fetch("js/map_data.js", cache / "dates.js").read_text(encoding="utf-8")
    # The published JS begins with a JSON array. Decode it as data.
    eras, _ = json.JSONDecoder().raw_decode(source.split("window.DYNASTY_DATA = ", 1)[1].lstrip())
    periods = []
    for era in eras:
        if era["key"] not in DYNASTIES:
            continue
        start = era["fromYear"]
        for phase in era["phases"]:
            until = phase["until"]
            # The source sometimes uses Chinese regnal year numbers for the Gregorian year.
            # Xin's accession was in Jan 9 CE; Wei's abdication was in Feb 266 CE.
            if phase["snap"] == "s_xihan_c":
                until = 9
            if phase["snap"] == "s_sanguo_b":
                until = 266
            if start <= 420:
                periods.append((start, min(until - 1, 420), era["key"], phase["snap"]))
            start = until
    return periods


def as_polygons(geom):
    if not geom.is_valid:
        geom = shapely.make_valid(geom)
    if geom.geom_type in {"Polygon", "MultiPolygon"}:
        return geom
    polygons = []
    for child in getattr(geom, "geoms", []):
        if child.geom_type in {"Polygon", "MultiPolygon", "GeometryCollection"}:
            polygons.append(as_polygons(child))
    return unary_union(polygons)


def build(cache):
    periods = load_periods(cache)

    def load_snapshot(period):
        _, _, dynasty, key = period
        raw = fetch(f"data/atlas/{dynasty}/{key}.geojson", cache / (key + ".json"))
        obj = json.loads(raw.read_bytes())
        direct = {f["id"]: f for f in obj["features"]}
        # Only entries explicitly enumerated as polities are eligible for reuse.
        refs = [s if "/" in s else f"{key}/{s}" for s in obj["snapshot"]["polities"]]
        return key, refs, direct

    with ThreadPoolExecutor(max_workers=8) as pool:
        datasets = {key: (refs, direct) for key, refs, direct in pool.map(load_snapshot, periods)}
    allowed = {s for refs, _ in datasets.values() for s in refs}

    @lru_cache(maxsize=None)
    def feature(ref):
        assert ref in allowed, f"Not a published polity: {ref}"
        key, name = ref.split("/", 1)
        f = datasets[key][1][name]
        assert f["properties"].get("role") and "category" not in f["properties"], ref
        return f

    @lru_cache(maxsize=None)
    def polygon(ref):
        return as_polygons(shape(feature(ref)["geometry"]))

    def ref_named(key, name):
        return next(ref for ref in datasets[key][0] if feature(ref)["properties"]["title"] == name)

    @lru_cache(maxsize=None)
    def revised(ref, changes):
        geom = polygon(ref)
        for op, *refs in changes:
            delta = polygon(refs[0])
            for other in refs[1:]:
                if op == "omitLaterGain":
                    delta = delta.difference(polygon(other))
                else:
                    delta = delta.intersection(polygon(other))
            geom = as_polygons(geom.union(delta) if op == "add" else geom.difference(delta))
        return geom

    output_regions = []
    lookup = {}

    def region(ref, name, changes=()):
        record_key = (ref, name, changes)
        if record_key not in lookup:
            geom = revised(ref, changes)
            geom = shapely.set_precision(geom, .001)
            # Retain rings and enclaves while limiting delivery size at globe scale.
            geom = geom.simplify(.012, preserve_topology=True)
            if geom.is_empty:
                return None
            p = feature(ref)["properties"]
            xy = p.get("anchor")
            if not xy or not geom.covers(Point(xy)):
                largest = max(shapely.get_parts(geom), key=lambda part: part.area)
                point = largest.representative_point()
                xy = [round(point.x, 3), round(point.y, 3)]
            color = COLORS.get(name, PALETTE[sum(ord(ch) for ch in name) % len(PALETTE)])
            lookup[record_key] = len(output_regions)
            output_regions.append({"name": name, "label": xy, "color": color, "geometry": mapping(geom)})
        return lookup[record_key]

    def regions(key, dynasty, year):
        refs = list(datasets[key][0])
        notes = []
        if key == "s_zhanguo_b2" and year < -286:
            # Zhongshan fell in 296 BCE; Song survived another ten years.
            for name in ["齐", "魏", "楚"]:
                refs.remove(ref_named(key, name))
                refs.append(ref_named("s_zhanguo_b", name))
            refs.append(ref_named("s_zhanguo_b", "宋"))
        if -284 <= year <= -280:
            refs = [r for r in refs if feature(r)["properties"]["title"] not in {"燕", "齐"}]
            notes.append("燕军占领齐地期间，两国在山东的控制线资料不足，相关范围留白。")
        if key == "s_zhanguo_c" and year < -272:
            refs.append(ref_named("s_zhanguo_b2", "义渠"))
        if year == -207:
            # The source depicts Julu earlier in this year, before the fall of Qin.
            refs = [r for r in refs if feature(r)["properties"]["title"] != "秦"]
            notes.append("秦王子婴降后，关中年末控制外缘待考。")
        if year in (-209, -208):
            notes.append("反秦诸部的边界只能部分复原。")
        if year == -206:
            notes.append("分封初期各王国和实际驻地差别较大。")
        if year == 420:
            notes.append("北凉取酒泉后，李恂据敦煌；旧西凉内部的控制线待考。")
        if 385 <= year <= 393:
            notes.append("前秦余部等势力的控制线待考。")
        if year in (384, 385):
            notes.append("长安在前秦、西燕相争期间的关中界线待考。")
        if 403 <= year <= 411:
            notes.append("后凉亡后，姑臧一带数度易手，逐年控制线待考。")
        final = []
        for ref in refs:
            p = feature(ref)["properties"]
            raw_name, role = p["title"], p["role"]
            if role == "neighbor" and raw_name not in NEIGHBOURS:
                continue
            # Never project the later steppe confederations' maximum extents
            # back to early nomadic peoples. The Xianbei polygon reaches into
            # today's Xinjiang even in 25 CE, overlapping other recorded states.
            if raw_name == "鲜卑" or raw_name == "匈奴" and year < -209:
                continue
            if raw_name.startswith("西域都护（伊吾") and 73 <= year <= 90:
                notes.append("伊吾与西域诸国间接控制的逐年范围待考。")
                continue
            if raw_name in {"南越", "闽越"} and year < -202:
                continue
            if raw_name == "高句丽" and year < -37:
                continue
            if raw_name == "南越（赵佗）" and year <= -203:
                continue
            changes = []
            name = NAMES.get(raw_name, raw_name)
            if name == "辽东公孙氏" and year == 237:
                name = "燕（公孙渊）"
                notes.append("据《三国志》卷八《公孙渊传》，景初元年公孙渊自立为燕王。")
            if dynasty == "xihan" and name == "汉":
                name = "西汉"
            if dynasty == "sanguo":
                name = {"魏": "曹魏", "吴": "孙吴", "晋": "西晋"}.get(name, name)
            if dynasty == "xijin" and name == "晋":
                name = "西晋"
            if dynasty == "nanbei" and name == "宋":
                name = "刘宋"
            if -230 <= year <= -222 and name == "秦":
                # A late Warring States outline already includes Jiuyuan. The
                # separately mapped 215 BCE Ordos gain must not be backdated.
                changes.append(("omitLaterGain", ref_named("s_qin_b", "秦"), ref_named("s_qin_a", "秦")))
            if key == "s_zhanguo_c" and name == "秦":
                if year < -272:
                    changes.append(("omit", ref_named("s_zhanguo_b2", "义渠")))
                if year < -260:
                    # The source aggregates several Qin campaigns in this single phase.
                    # Omit later gains against Han/Zhao until the date of Changping.
                    for state in ("韩", "赵"):
                        changes.append(("omit", ref_named("s_zhanguo_b2", state)))
                    notes.append("上党等争夺区域的逐年界线待考。")
            if name == "周" and year >= -256:
                continue
            if name == "前燕" and year < 337:
                name = "慕容部"
            if name == "后凉" and year == 385:
                name = "吕光"
            if name == "代" and 376 <= year <= 385 or name == "西凉" and 0 < year < 400:
                continue
            if name == "西秦" and 400 <= year <= 408:
                continue
            if name == "谯蜀" and year == 404:
                continue
            if name == "后凉" and year >= 403 or name == "南凉" and year >= 414:
                continue
            if name == "后秦" and year in (384, 385):
                changes.append(("omit", ref_named("s_dongjin_f", "东晋"), ref_named("s_nanbei_0", "胡夏")))
            if name == "北凉" and 403 <= year <= 411:
                changes.append(("omit", ref_named("s_dongjin_397", "后凉")))
            if name == "北凉" and year == 420:
                # The whole 419 Western Liang polygon contains both Jiuquan
                # and Dunhuang. Withhold it until the transfer can be split.
                changes.append(("omit", ref_named("s_dongjin_f", "西凉")))
            if year in (418, 419) and name in {"东晋", "夏"}:
                # Use only the overlap between Jin's documented 417 gain and Xia's
                # next independently mapped footprint; no arbitrary modern cut lines.
                guanzhong = (ref_named("s_dongjin_f", "东晋"), ref_named("s_nanbei_0", "胡夏"))
                changes.append((("omit" if name == "东晋" else "add"), *guanzhong))
                notes.append("关中按《咸阳市志》418年夏军入长安校正，交接地带外缘为概略重建。")
            index = region(ref, name, tuple(changes))
            if index is not None:
                final.append(index)
        return tuple(final), "".join(dict.fromkeys(notes))

    phases = []
    for start, end, dynasty, key in periods:
        for year in range(start, end + 1):
            if year == 0:
                continue
            items, detail = regions(key, dynasty, year)
            if phases and phases[-1][2:] == [key, items, detail]:
                phases[-1][1] = year
            else:
                phases.append([year, year, key, items, detail])

    def js(obj):
        return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))

    out = ROOT / "dist/globe/qin-boundaries.js"
    lines = [
        "// SPDX-License-Identifier: GPL-3.0-only",
        "// Polity outlines © 2026 DeanChensj / 江山时序, after aourednik/historical-basemaps.",
        "// Modified by 舆时: regional selection, year-end alignment, named chronological corrections,",
        "// topology repair, simplification and interval/geometry deduplication. No prefecture layers.",
        f"// Source: {REPO}/tree/{REVISION}/data/atlas",
        "// Editable source and regeneration: tools/build_period_atlas.py. See assets/licenses/Jiangshan-GPL-3.0.txt.",
        "(() => {", "  'use strict';", "  const regions = [",
        *("    " + js(r) + "," for r in output_regions), "  ];",
        "  const periods = [", *("    " + js(s) + "," for s in phases), "  ];",
        f"  const sourceRoot = {js(REPO + '/blob/' + REVISION + '/data/atlas/')};",
        f"  const licenseUrl = {js(LICENSE)};",
        f"  const baseNote = {js(SOURCE_NOTE)};",
        f"  const changanSource = {js(CHANGAN)};",
        f"  const gongsunYuanSource = {js(GONGSUN_YUAN)};",
        """  const mappedPeriods = periods.map(([from, to, snap, ids, detail]) => {
    const period = {
      from, to, snap, regions: ids.map(index => regions[index]),
      source: '江山时序 Jiangshan Atlas（DeanChensj），据 aourednik/historical-basemaps 修订；取政权层并简化、校核年代',
      sourceUrl: sourceRoot + snap.split('_')[1] + '/' + snap + '.geojson',
      license: 'GPL-3.0', licenseUrl,
      coverageLabel: '有据分期 · 概略疆域',
      note: baseNote + detail
    };
    if (from === 418) period.chronologySourceUrl = changanSource;
    if (from === 237) period.chronologySourceUrl = gongsunYuanSource;
    return period;
  });
  function periodAtlasAt(year) {
    if (!Number.isInteger(year) || year === 0) return null;
    return mappedPeriods.find(period => period.from <= year && year <= period.to) || null;
  }
  periodAtlasAt.changeYears = periods.map(([from]) => from);
  window.periodAtlasAt = periodAtlasAt;""",
        "})();", "",
    ]
    out.write_text("\n".join(lines), encoding="utf-8")
    license_text = fetch("LICENSE", cache / "upstream-license.txt").read_bytes()
    license_out = ROOT / "dist/assets/licenses/Jiangshan-GPL-3.0.txt"
    license_out.parent.mkdir(exist_ok=True)
    license_out.write_bytes(license_text)
    print(f"{len(phases)} periods; {len(output_regions)} distinct polity shapes; {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Directory for source snapshots at the pinned revision")
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(exist_ok=True, parents=True)
        build(args.cache)
    else:
        with tempfile.TemporaryDirectory() as temp:
            build(Path(temp))
