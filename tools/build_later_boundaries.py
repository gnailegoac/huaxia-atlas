"""Build the Chinese historical globe's 421–1644 layer. SPDX-License-Identifier: GPL-3.0-only.

Install shapely>=2,<3, then run python tools/build_later_boundaries.py [--cache DIRECTORY].
Only features explicitly referenced by snapshot.polities are eligible, including when a
phase reuses a feature from another source file. No prefecture or province geometry is used.
"""

import argparse
import json
import tempfile
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path

import shapely
from shapely.geometry import Point, mapping, shape

from build_period_atlas import LICENSE, PALETTE, REPO, REVISION, ROOT, as_polygons, fetch

FIRST, LAST = 421, 1644
DYNASTIES = {"nanbei", "sui", "tang", "wudai", "beisong", "nansong", "yuan", "ming", "qing"}
NEIGHBOURS = {
    "柔然", "突厥", "东突厥", "西突厥", "吐谷浑", "吐蕃", "震国", "渤海", "高句丽",
    "高丽", "朝鲜", "南诏", "大理", "后金", "西辽", "高昌回鹘", "甘州回鹘", "沙州归义军",
    "凉州（六谷部）", "察合台汗国", "回鹘", "黠戛斯", "党项（定难军）", "方国珍", "周（张士诚）",
}
EXCLUDE = {"中天竺（王玄策破敌）", "台湾（荷占）", "北元（鞑靼 · 瓦剌）"}
NAMES = {
    "胡夏": "夏", "齐": "南齐", "梁": "南梁", "陈": "南陈", "唐（李渊）": "李渊部",
    "吴（杜伏威）": "杜伏威部", "唐 · 岐": "唐", "吴": "南吴", "楚（马楚）": "马楚",
    "荆南（南平）": "荆南", "党项（定难军）": "定难军", "南宋（闽广行朝）": "南宋",
    "吐谷浑（唐册封诺曷钵）": "吐谷浑",
    "北庭都护府（孤悬坚守）": "北庭都护府", "安西都护府（孤悬坚守）": "安西都护府",
    "天完（徐寿辉）": "天完",
    "明夏（明升）": "明夏", "明夏（明玉珍）": "明夏", "归义军（张议潮）": "归义军",
    "沙州归义军": "归义军", "吐蕃（总制院辖）": "元总制院辖区", "元梁王": "云南元朝旧部",
}
COLORS = {
    "刘宋": "#a98667", "北魏": "#8b9d90", "南齐": "#ad8768", "南梁": "#aa876c", "南陈": "#a98372",
    "隋": "#a79170", "唐": "#b68c6e", "武周": "#9f8792", "北宋": "#af9568", "南宋": "#a89768",
    "辽": "#789394", "契丹": "#789394", "金": "#9c8997", "西夏": "#ab876e", "大理": "#86a08b",
    "大蒙古国": "#8f9b7f", "元": "#8f9b7f", "明": "#b48369", "南明": "#b5846e",
    "清": "#879f90", "后金": "#879f90", "大顺": "#9c87a2", "大西": "#91a0af",
}
# Calendar-year corrections and changes inside upstream intervals. Each breakpoint
# is merged again if its source, shapes and notes are identical to the prior frame.
CHANGES = {422, 535, 552, 555, 583, 619, 623, 646, 647, 682, 744, 756, 759, 762, 883, 884,
           902, 909, 913, 916, 917, 918, 924, 926, 928, 1094, 1096, 1116, 1120, 1277, 1278,
           1353, 1355, 1357, 1360, 1362, 1364, 1392, 1435, 1583}
NOTES = {
    "nanbei": "南北交界及沿淮战线取所选分期的概略位置。",
    "sui": "南北整合与隋末各势力按分期取形，边郡驻军和各地起兵的范围只能近似表示。",
    "tang": "都护府与羁縻机构分列，其外缘表示影响范围，驻军、册封与州县治理程度各异。",
    "wudai": "五代与十国并存。藩镇与王国按所选年称名，割据地区边线取概略范围。",
    "beisong": "宋、辽及西北诸政权分别显示。辽在部分时期使用国号契丹，图中沿用史学分期名。",
    "nansong": "宋、金、蒙古等分别显示。战时城市屡次易手，边线采用所选分期概略范围。",
    "yuan": "元末各势力控制线频繁变化，分期图仅能反映有轮廓可考的部分。",
    "ming": "明廷州县和边疆卫所分列。漠北、西域及青藏高原部分地区缺少可区分同期各方的轮廓，保留空白。",
    "qing": "图示北京清廷、南京弘光政权、西安大顺及成都大西。河南、荆襄多方交错，争夺地带局部留白。",
}
CHRONOLOGY = "https://dict.revised.moe.edu.tw/appendix.jsp?ID=1&la=0&powerMode=0&ver=5"
LUOYANG = "https://oss.ly.gov.cn/upload-file/files/20241218/4bf4f3e74241441c9b6f9dc5f46ace8f.pdf#page=162"
KAIFENG = "https://www.hncourt.gov.cn/public/detail.php?id=199775"
HENAN = "https://ming.cnhis.ncnu.edu.tw/wp-content/uploads/2014/05/ming22_03Ho_full.pdf#page=4"
JIN_ACCESSION = "https://ygx.sxu.edu.cn/portals/15wdsg"
LIAO_SHANGJING = "https://www.blzq.gov.cn/zjzq/lswh/202002/t20200229_1915635.html"
SONG_COURT = "https://www.jiangmen.gov.cn/newzjqx/lyzy/lyjd/qxwh/content/post_3545767.html"
YUNNAN = "https://schina-publication.hkust.edu.hk/sites/default/files/pubs/Jour-19.2.A01.pdf#page=22"
JIANZHOU = "https://www.dpm.org.cn/explode/others/204271.html"


def name_at(title, era, year):
    if title == "宋":
        return "刘宋" if era == "nanbei" else "北宋"
    if title == "西魏" and year == 534:
        return "北魏（长安朝廷）"
    if title == "西梁" and year == 554:
        return "萧詧部"
    if title == "柔然" and year >= 552 or title == "突厥" and 583 <= year <= 617:
        return None
    if title == "突厥" and 676 <= year < 682:
        return None
    if title == "回鹘" and year >= 840 or title == "突厥" and 744 <= year <= 754:
        return None
    if title == "郑（王世充）" and year == 618:
        return "洛阳隋廷"
    if title == "夏（窦建德）" and year == 617:
        return "窦建德部"
    if title == "汉东（刘黑闼）" and year >= 623:
        return None
    if title == "宋（辅公祏）" and year < 623:
        return "杜伏威部"
    if title.startswith("漠北羁縻府州"):
        return "薛延陀"
    if title == "燕然（安北）都护府" and year < 647:
        return None
    if title.startswith("大燕（"):
        return "安禄山部" if year == 755 else "燕（安史）"
    if title == "大齐（黄巢）":
        return None if year >= 883 else "齐（黄巢）"
    if era == "tang" and year >= 885 and title.split("（")[0] in {
        "宣武", "河东", "西川", "淮南", "镇海", "武安", "荆南", "威武", "岭南"
    }:
        # A static 885–906 extent cannot attest a named governor for 22 years.
        return title.split("（")[0] + "藩镇"
    if title == "南诏" and year >= 902:
        return "大长和"
    if title == "大长和" and year >= 928 or title == "大理" and year == 936:
        return None
    if title == "大理" and era == "beisong" and 1094 <= year <= 1095:
        return "大中（高升泰）"
    if title == "闽" and year < 909:
        return "威武军"
    if title == "南汉" and year < 918:
        return "岭南刘氏" if year < 917 else "大越（刘氏）"
    if title == "荆南（南平）" and year < 924:
        return "荆南高氏"
    if title == "契丹" and year < 916:
        return "契丹部族联盟"
    if title == "南宋（闽广行朝）" and year == 1278:
        return None
    if title == "周（张士诚）":
        return "张士诚部" if year >= 1353 else None
    if title == "夏（明玉珍）":
        return "明夏" if year >= 1362 else "明玉珍部" if year >= 1357 else None
    if title == "天完 · 陈友谅":
        return "汉（陈友谅）" if year >= 1360 else "天完"
    if title == "吴（朱元璋）" and year < 1364:
        return "朱元璋部"
    if title == "红巾军（刘福通）" and year >= 1355:
        return "宋（韩林儿）"
    if title == "朝鲜" and year < 1392:
        return "高丽"
    if title == "奴儿干都司" and year >= 1435:
        return None
    if title in {"大顺（李自成）", "大西（张献忠）"}:
        if year == 1643:
            return "李自成部" if title.startswith("大顺") else "张献忠部"
        return title[:2]
    return NAMES.get(title, title)


def load_periods(cache):
    raw = fetch("js/map_data.js", cache / "dates.js").read_text(encoding="utf-8")
    eras, _ = json.JSONDecoder().raw_decode(raw.split("window.DYNASTY_DATA = ", 1)[1].lstrip())
    periods = []
    for era in eras:
        if era["key"] not in DYNASTIES:
            continue
        start = era["fromYear"]
        for phase in era["phases"]:
            until = phase["until"]
            if start <= LAST and until > FIRST:
                periods.append((max(FIRST, start), min(LAST, until - 1), phase["snap"]))
            start = until
    assert periods[0][0] == FIRST and periods[-1][1] == LAST
    assert all(a[1] + 1 == b[0] for a, b in zip(periods, periods[1:]))
    return periods


def build(cache):
    periods = load_periods(cache)

    @lru_cache(maxsize=None)
    def dataset(key):
        era = key.split("_")[1]
        data = json.loads(fetch(f"data/atlas/{era}/{key}.geojson", cache / (key + ".json")).read_bytes())
        refs = [r if "/" in r else key + "/" + r for r in data["snapshot"]["polities"]]
        return refs, {f["id"]: f for f in data["features"]}

    with ThreadPoolExecutor(max_workers=8) as pool:
        list(pool.map(dataset, [key for _, _, key in periods]))
    allowed = {r for _, _, key in periods for r in dataset(key)[0]}

    @lru_cache(maxsize=None)
    def feature(ref):
        key, identity = ref.split("/", 1)
        f = dataset(key)[1][identity]
        assert ref in allowed and f["properties"].get("role") and "category" not in f["properties"], ref
        return f

    @lru_cache(maxsize=None)
    def geom(ref):
        polygon = shapely.set_precision(as_polygons(shape(feature(ref)["geometry"])), .001)
        return shapely.set_precision(polygon.simplify(.012, preserve_topology=True), .001)

    @lru_cache(maxsize=None)
    def named(key, title):
        ref = next(r for r in dataset(key)[0] if feature(r)["properties"]["title"] == title)
        return geom(ref)

    def corrected(year, name, polygon):
        # Masks below are licensed polity shapes used only to remove uncertain
        # areas, never a way to claim all a later ruler's gains in an earlier year.
        if 422 <= year < 427 and name == "刘宋":
            return polygon.difference(named("s_nanbei_427", "北魏"))
        if year == 755 and name == "安禄山部":
            return polygon.difference(named("s_tang_0", "郑（王世充）"))
        if year == 756 and name == "唐":
            disputed = named("s_sui_d", "唐（李渊）").intersection(named("s_tang_d1", "大齐（黄巢）"))
            return polygon.difference(disputed)
        if year in (757, 758, 762) and name == "燕（安史）":
            return polygon.difference(named("s_tang_0", "郑（王世充）"))
        if 907 <= year <= 922 and name == "后梁":
            return polygon.difference(named("s_tang_d2", "唐 · 岐"))
        if 907 <= year < 913 and name == "晋":
            # Before the conquest of Liu Shouguang the Yanyun area is unsafe
            # to attribute to Jin. The dated later cession supplies a mask only.
            yanyun = named("s_wudai_c0", "契丹").difference(named("s_wudai_b2", "契丹"))
            return polygon.difference(yanyun)
        if year == 936 and name == "后晋":
            return polygon.intersection(named("s_wudai_a", "晋"))
        if 1115 <= year < 1120 and name == "金":
            # The source dates a decade of conquests to the first year. Mask
            # the western steppe (incl. the Liao capital) and, in 1115, Liaodong.
            polygon = polygon.difference(named("s_tang_a4", "安北都护府"))
            if year == 1115:
                polygon = polygon.difference(named("s_ming_0d", "明"))
            return polygon
        if 1127 <= year < 1141 and name == "金":
            return polygon.difference(named("s_beisong_d", "宋"))
        if year == 1277 and name == "南宋":
            return polygon.difference(named("s_yuan_c", "陈友定"))
        if year == 1363 and name == "朱元璋部":
            return polygon.difference(named("s_yuan_b", "天完 · 陈友谅"))
        if year == 1644 and name == "南明":
            return polygon.difference(named("s_ming_c2", "大顺（李自成）"))
        if 1583 <= year < 1616 and name == "明":
            return polygon.difference(named("s_ming_1616", "后金"))
        return polygon

    def annotation(year, era):
        note = NOTES[era]
        url = ""
        if 422 <= year < 427:
            note += "北魏南攻后，洛阳、滑台周边取分期差集留白。"
        if 534 <= year <= 535 or 554 <= year <= 555 or 617 <= year <= 619:
            url = CHRONOLOGY
        if 755 <= year <= 762:
            note += "两京在756年先后失守，次年收复。洛阳759年再陷，762年再收复。缺少当年战线的部分留白。"
            url = LUOYANG
        if 883 <= year <= 884:
            note += "唐于883年收复长安，黄巢离开关中后的流动作战范围留白。"
        if 885 <= year <= 906:
            note += "藩镇为唐末割据格局的分期示意，任将与实际控制州郡在此间多有变动。"
        if 907 <= year <= 922:
            note += "岐据凤翔，关中与后梁的分界不能从底图分出，故局部留白。"
        if 907 <= year < 913:
            note += "刘氏据幽州，燕地与晋的分界待考。"
        if 928 <= year <= 936:
            note += "大长和、大天兴、大义宁更替期间的云南外缘待考。"
        if year == 936:
            note += "后晋已立于太原，洛阳后唐朝廷尚存至公元937年1月。河东以外的交接范围留白。"
            url = JIN_ACCESSION
        if 1115 <= year < 1120:
            note += "金在会宁一带兴起。辽上京至1120年才被金军攻陷，前期战区逐年界线无据处留白。"
            url = LIAO_SHANGJING
        if 1127 <= year < 1141:
            note += "靖康后中原反复争夺，汴京经历宋臣留守、金与刘齐统治等变化，原宋境内缺乏同期界线处留白。"
            url = KAIFENG
        if year == 1363:
            note += "鄱阳湖战后陈理仍据武昌，汉与朱元璋所部外缘待考，鄂赣交界局部留白。"
        if 1276 <= year <= 1278:
            note += "临安降后宋廷经闽入粤，1278年驻崖山。各路守军和海上行朝的控制范围不能用整片闽广代表。"
            url = SONG_COURT
        if 1363 <= year < 1382:
            note += "云南元朝旧部合示滇中梁王、滇西段氏等，彼此控制线待考。"
            url = YUNNAN
        if 1583 <= year < 1616:
            note += "建州女真逐步整合，努尔哈赤在1603年迁居赫图阿拉。明辽东与建州诸部的分界局部留白。"
            url = JIANZHOU
        if year == 1644:
            url = HENAN
        if "留白" in note or year in (755, 756, 757, 758, 762, 883, 884, 1277, 1278, 1363):
            note += "资料留白处的边缘仅表示制图范围。"
        return note, url

    objects = []
    lookup = {}
    frames = []
    for start, end, key in periods:
        era = key.split("_")[1]
        breaks = sorted({start, end + 1} | {y for y in CHANGES if start < y <= end})
        for year, until in zip(breaks, breaks[1:]):
            items = []
            refs = list(dataset(key)[0])
            if 640 <= year < 646:
                refs += [r for r in dataset("s_tang_a1b")[0] if feature(r)["properties"]["title"].startswith("漠北羁縻府州")]
            if year == 925:
                # The fall of Balhae was in early 926. Retain the last published
                # pre-conquest outlines on BOTH sides rather than advance the conquest.
                refs = [r for r in refs if feature(r)["properties"]["title"] != "契丹"]
                refs += [r for r in dataset("s_wudai_b1")[0] if feature(r)["properties"]["title"] in {"契丹", "渤海"}]
            for ref in refs:
                props = feature(ref)["properties"]
                raw, role = props["title"], props["role"]
                if raw in EXCLUDE or role == "neighbor" and raw not in NEIGHBOURS:
                    continue
                name = name_at(raw, era, year)
                if name:
                    items.append((role, name, corrected(year, name, geom(ref)), props.get("anchor")))
            # Subordinate and split-out states often reuse the background ruler's
            # outline. Specific smaller jurisdictions take precedence over envelopes.
            # Lower-confidence, broad neighbour outlines are trimmed last.
            items.sort(key=lambda i: (i[0] == "neighbor" and i[1] != "后金", i[2].area, i[1]))
            occupied = shapely.GeometryCollection()
            ids = []
            for _, name, polygon, anchor in items:
                if polygon.is_empty:
                    continue
                # Clip in full precision: snapping new intersections onto the
                # input grid can otherwise move shared boundaries into a neighbour.
                polygon = as_polygons(shapely.set_precision(polygon, 0).difference(occupied))
                if polygon.geom_type == "MultiPolygon":
                    # Tiny splinters where two digitizations of a coastline differ
                    # are narrower than the simplification tolerance. Preserve compact islands.
                    parts = [p for p in polygon.geoms if p.area >= .05 or p.area / p.length >= .006]
                    polygon = shapely.union_all(parts)
                if polygon.is_empty or polygon.area < .001:
                    continue
                occupied = occupied.union(polygon)
                identity = (name, shapely.to_wkb(polygon.normalize()))
                if identity not in lookup:
                    if not anchor or not polygon.covers(Point(anchor)):
                        center = max(shapely.get_parts(polygon), key=lambda p: p.area).representative_point()
                        anchor = [round(center.x, 4), round(center.y, 4)]
                    color = COLORS.get(name, PALETTE[sum(map(ord, name)) % len(PALETTE)])
                    lookup[identity] = len(objects)
                    objects.append({"name": name, "label": anchor, "color": color, "geometry": mapping(polygon)})
                ids.append(lookup[identity])
            note, url = annotation(year, era)
            payload = [key, ids, note, url]
            if frames and frames[-1][2:] == payload:
                frames[-1][1] = until - 1
            else:
                frames.append([year, until - 1, *payload])
    export(objects, frames)


def export(objects, frames):
    def compact(record):
        return json.dumps(record, ensure_ascii=False, separators=(",", ":"))

    lines = [
        "// SPDX-License-Identifier: GPL-3.0-only",
        "// Polity outlines © 2026 DeanChensj / 江山时序, after aourednik/historical-basemaps.",
        "// Modified by 舆时: regional selection, calendar and frontier corrections, topology and deduplication.",
        f"// Source: {REPO}/tree/{REVISION}/data/atlas",
        "// Editable generator: tools/build_later_boundaries.py. License: assets/licenses/Jiangshan-GPL-3.0.txt.",
        "(() => {", "  'use strict';", "  const shapes = [", *("    " + compact(s) + "," for s in objects),
        "  ];", "  const periods = [", *("    " + compact(p) + "," for p in frames), "  ];",
        f"  const sourceRoot = {compact(REPO + '/blob/' + REVISION + '/data/atlas/')};",
        f"  const licenseUrl = {compact(LICENSE)};",
        """  const frames = periods.map(([from, to, snap, ids, note, chronologySourceUrl]) => ({
    from, to, snap, regions: ids.map(i => shapes[i]), note, chronologySourceUrl,
    source: '江山时序 Jiangshan Atlas（DeanChensj），据 historical-basemaps 修订；舆时校核名称与年代',
    sourceUrl: sourceRoot + snap.split('_')[1] + '/' + snap + '.geojson',
    license: 'GPL-3.0', licenseUrl, coverageLabel: '有据分期 · 概略疆域'
  }));
  function laterAtlasAt(year) {
    if (!Number.isInteger(year)) return null;
    return frames.find(frame => frame.from <= year && year <= frame.to) || null;
  }
  laterAtlasAt.changeYears = frames.map(frame => frame.from);
  window.laterAtlasAt = laterAtlasAt;
})();""", "",
    ]
    output = ROOT / "dist/globe/later-boundaries.js"
    output.write_bytes("\n".join(lines).encode("utf-8"))
    print(f"{len(frames)} intervals, {len(objects)} distinct shapes, {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Directory of snapshots at the pinned source revision")
    options = parser.parse_args()
    if options.cache:
        options.cache.mkdir(parents=True, exist_ok=True)
        build(options.cache)
    else:
        with tempfile.TemporaryDirectory() as directory:
            build(Path(directory))
