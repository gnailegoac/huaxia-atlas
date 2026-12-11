"""1916–1929 polity and sphere-of-control layers. SPDX-License-Identifier: GPL-3.0-only.

Only the polity features listed by the pinned Jiangshan snapshots are used.
The regional layer uses their published phase boundaries, with names dated to
the end of the selected year. The world builder clips foreign possessions.
"""

import json
from functools import lru_cache

from shapely.geometry import shape

from build_period_atlas import LICENSE, REPO, REVISION, as_polygons, fetch

WARLORDS = "https://eprints.soas.ac.uk/40031/1/Chen_2023.pdf#page=99"
EXPEDITION = "https://history.state.gov/historicaldocuments/frus1928v02/d100"
PHASES = [(1919, "w1"), (1923, "w2"), (1925, "w3"), (1926, "w3b"), (1927, "w4"), (1929, "a")]
FACTIONS = {
    "直系": ("Zhili Clique", "直系"), "奉系": ("Fengtian Clique", "奉系"),
    "晋系": ("Shanxi Clique", "晋系"), "西北诸马": ("Ma Cliques", "西北马氏势力"),
    "新疆": ("Xinjiang Provincial Government", "新疆省政府"),
    "皖系": ("Anhui Clique", "皖系"), "西北国民军": ("Guominjun", "西北国民军"),
    "川滇黔军阀": ("Southwestern Cliques", "川滇黔地方势力"),
    "西南川滇黔桂各系": ("Southwestern Cliques", "西南地方势力"),
}


@lru_cache(maxsize=None)
def _snapshot(cache, key):
    path = f"data/atlas/roc/{key}.geojson"
    data = json.loads(fetch(path, cache / (key + ".json")).read_bytes())
    return data["snapshot"]["polities"], {f["id"]: f for f in data["features"]}


@lru_cache(maxsize=None)
def _polity(cache, key, name):
    feature = _snapshot(cache, key)[1][name]
    props = feature["properties"]
    if props.get("role") not in ("main", "rival") or "category" in props:
        raise ValueError(f"Expected a licensed polity outline in {key}: {name}")
    return as_polygons(shape(feature["geometry"]))


def _name(raw, year):
    if raw.startswith(("北洋政府", "安国军政府")):
        return "Beiyang Government", "中华民国（北京政府）"
    if raw.startswith("护法军政府"):
        return "Southwestern Cliques", "西南各省地方势力" if year == 1916 else "西南护法阵营"
    if raw.startswith("广州政府") or (raw == "广州国民政府" and year == 1924):
        return "Guangzhou Military Government", "广东地方军政府"
    if raw in ("广州国民政府", "国民政府"):
        return "Nationalist Government (China)", {1925:"广州国民政府",1926:"国民政府",1927:"南京国民政府"}[year]
    if raw.startswith("五省联军"):
        return ("Lower Yangtze Cliques", "长江下游地方势力") if year == 1924 else ("Sun Chuanfang Clique", "孙传芳部")
    if raw == "中华民国":
        return "Republic of China", raw
    return FACTIONS[raw.split("（")[0]]


def china_republic_regions(year, cache):
    if not 1916 <= year <= 1929:
        return []
    cache.mkdir(parents=True, exist_ok=True)
    key = "s_roc_" + next(snap for end,snap in PHASES if year <= end)
    tibet = _polity(cache, "s_roc_w1", "西藏地方")
    note = ("色块表示这一阶段国内主要军政势力的大致活动范围。" if year <= 1927 else
            "东北易帜后按承认南京国民政府的范围合绘，各地仍有各自的军政当局。")
    def credit(snap, scope):
        return {"source":"江山时序 · 民国分期政权图", "sourceUrl":f"{REPO}/blob/{REVISION}/data/atlas/roc/{snap}.geojson",
                "license":"GPL-3.0", "licenseUrl":LICENSE, "scopeNote":scope,
                "chronologySourceUrl":EXPEDITION if year >= 1928 else WARLORDS}
    result = []
    for ref in _snapshot(cache, key)[0]:
        snap, name = ref.split("/", 1) if "/" in ref else (key, ref)
        if not snap.startswith("s_roc") or name == "西藏地方":
            continue
        props = _snapshot(cache, snap)[1][name]["properties"]
        if props.get("role") not in ("main", "rival"):
            continue
        polygon = _polity(cache, snap, name)
        if year >= 1927:
            polygon = as_polygons(polygon.difference(tibet))
        entity, label = _name(name, year)
        result.append((entity, label, polygon, credit(key, note)))
    result.append(("Tibet", "西藏地方政府", tibet, credit("s_roc_w1", "按拉萨地方政府当时实际管辖的范围绘制。")))
    return result
