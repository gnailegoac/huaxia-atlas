"""Supply small land polygons omitted from the modern historical world layer.

Natural Earth geometry represents the land only. Historical dates and political
status come from separate sources. No ocean or exclusive economic zone is filled.
"""

import json
from functools import lru_cache

from shapely.geometry import MultiPolygon, shape

from build_world_boundaries import NE_REV, polygons, verified

SOURCE = f"https://raw.githubusercontent.com/nvkelso/natural-earth-vector/{NE_REV}/geojson/ne_10m_admin_0_countries.geojson"
SHA = "239eec57ac17f100a11e2536cffc56752c318b50ae765b0918ff7aab4ce8f255"
NE = "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/"
VATICAN = "https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/VAT/ADM0/geoBoundaries-VAT-ADM0.geojson"
HISTORY = "https://history.state.gov/countries/"
PACIFIC = "https://www.hawaii.edu/cpis/wp-content/uploads/political-statuses.pdf"
ITALY = ("Papal States", "Kingdom of Italy", "Republic of Italy", "Kingdom of Italy (Napoleonic)")
BRITAIN = ("British Empire", "United Kingdom", "British Overseas Territories")
USA = ("United States of America",)
ROWS = [
    ("SMR", "Republic of San Marino", "圣马力诺共和国", 1645, "https://www.caa-mna.sm/about-san-marino", ITALY),
    ("LIE", "Principality of Liechtenstein", "列支敦士登公国", 1815, HISTORY+"liechtenstein", ("German Confederation", "Austrian Empire", "Swiss Confederation")),
    ("VAT", "Vatican City", "梵蒂冈城国", 1929, "https://www.vatican.va/roman_curia/secretariat_state/documents/informazione_generale/sp_ss_scv_info-generale_en.html", ITALY),
    ("TON", "Kingdom of Tonga", "汤加王国", 1845, HISTORY+"tonga", BRITAIN),
    ("WSM", "Samoa", "萨摩亚", 1962, HISTORY+"samoa", ("New Zealand",)),
    ("MDV", "Maldives", "马尔代夫", 1965, HISTORY+"maldives", BRITAIN),
    ("NRU", "Nauru", "瑙鲁", 1968, PACIFIC, ("Commonwealth of Australia",)),
    ("COM", "Comoros", "科摩罗", 1975, HISTORY+"comoros", ("French Fifth Republic",)),
    ("TUV", "Tuvalu", "图瓦卢", 1978, HISTORY+"tuvalu", BRITAIN),
    ("KIR", "Kiribati", "基里巴斯", 1979, HISTORY+"kiribati", BRITAIN+USA),
    ("MHL", "Marshall Islands", "马绍尔群岛", 1986, HISTORY+"marshall-islands", USA),
    ("FSM", "Micronesia", "密克罗尼西亚联邦", 1986, HISTORY+"micronesia", USA),
    ("PLW", "Palau", "帕劳", 1994, HISTORY+"palau", USA),
]


@lru_cache(maxsize=None)
def _features(cache, filename, source, digest):
    path = cache / filename
    cache.mkdir(parents=True, exist_ok=True)
    raw = verified(path if path.exists() else None, source, digest)
    if not path.exists():
        path.write_bytes(raw)
    return json.loads(raw)["features"]


@lru_cache(maxsize=None)
def _land(cache):
    selected = {code for code,*_ in ROWS}
    land = {f["properties"]["ADM0_A3"]:shape(f["geometry"]) for f in _features(cache,"ne_10m_admin_0_countries.geojson",SOURCE,SHA)
            if f["properties"]["ADM0_A3"] in selected}
    vatican = _features(cache,"vatican.geojson",VATICAN,"b97f90956a9622f4ad40037d4ae5a426ed1c114e3b71883bfa2ba7ca818864ba")
    land["VAT"] = shape(vatican[0]["geometry"])
    return land


def microstate_regions(year, cache):
    if not 1645 <= year <= 2000:
        return []
    land = _land(cache)
    result = []
    for code, key, label, first, chronology, parents in ROWS:
        if year < first or (code == "SMR" and year == 1739):
            continue
        geometry = land[code]
        note = "图示陆地，海岸线据 Natural Earth 简化。"
        if code == "LIE" and year < 1866:
            note = "当年为德意志邦联成员。"
        if code == "TON" and 1900 <= year < 1970:
            label, note = "汤加王国（英国保护）", "汤加保留君主和内政，外交由英国管理。"
        if code == "WSM" and year < 1997:
            label = "西萨摩亚"
        if code == "KIR" and year < 1983:
            # The Treaty of Tarawa took effect in 1983. Show only the Gilbert
            # group and Banaba in the intervening years of competing claims.
            geometry = MultiPolygon([p for p in polygons(geometry) if p.representative_point().x > 160])
            note = "图示吉尔伯特群岛和巴纳巴岛。有关其他岛屿的美基条约于1983年生效。"
            chronology = "https://www.doi.gov/node/11622"
        credit = {"source":"Natural Earth · 1:1000万陆地政区", "sourceUrl":NE,
                  "license":"公有领域", "licenseUrl":"https://www.naturalearthdata.com/about/terms-of-use/",
                  "chronologySourceUrl":chronology, "scopeNote":note, "removeFrom":list(parents)}
        if code == "VAT":
            credit.update(source="geoBoundaries · 梵蒂冈城国陆地边界", sourceUrl=VATICAN,
                          licenseUrl="https://www.geoboundaries.org/api/current/gbOpen/VAT/ADM0/",
                          scopeNote="按《拉特兰条约》设立的城国范围绘制。")
        result.append((key, label, geometry, credit))
    return result
