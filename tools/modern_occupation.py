"""Broad December 1937 and 1938 occupied areas on the historical coastline."""
import shapely
from shapely.geometry import Polygon
from build_period_atlas import LICENSE, REPO, REVISION
from modern_china_regions import _polity

OCCUPATION_URL = "https://maphub.cn/map/m8502/"
OCCUPATION_NOTE = ("按1937年末主要占领范围概绘，表示军事控制。"
                   "徐州、武汉、广州当年仍由中方控制。城市内的租界与敌后据点未单列。")

# Broad geographic limits for the first year of the war. The near-contemporary
# chronology distinguishes the Lower Yangtze from the later campaigns for
# Xuzhou and Wuhan: https://www.mofa.go.jp/mofaj/area/china/pdfs/rekishi_kk_c.pdf
# Clip these masks to both dated source polygons to retain the atlas coastline,
# concessions and pre-existing territorial divisions.
NORTH = [(109.7,41.15),(112.3,41.65),(114.8,42.2),(120.1,42.2),
         (120.1,38.1),(119.1,37.35),(118.1,36.78),(117.35,36.4),
         (116.4,36.44),(115.0,35.98),(114.25,35.96),(113.9,36.62),
         (113.35,37.48),(112.5,37.66),(112.12,37.61),(112.1,38.22),
         (112.62,39.05),(112.3,39.82),(111.44,40.4),(109.7,40.48)]
LOWER_YANGTZE = [(117.98,31.34),(118.34,31.78),(118.5,32.25),(119.41,32.55),
                 (120.23,32.32),(121.25,32.10),(122.23,31.85),(122.23,30.21),
                 (120.44,30.1),(119.96,30.20),(119.53,30.82),(119.13,31.04),
                 (118.58,31.18),(118.19,31.18)]


def occupation_1937(roc_geometry, japanese_1938_geometry):
    mask = shapely.union_all([Polygon(NORTH), Polygon(LOWER_YANGTZE)])
    return mask.intersection(shapely.make_valid(roc_geometry)).intersection(
        shapely.make_valid(japanese_1938_geometry))


def occupation_1938(cache):
    snapshot = "s_roc_1938"
    url = f"{REPO}/blob/{REVISION}/data/atlas/roc/{snapshot}.geojson"
    return _polity(cache, snapshot, "关内日占区"), {
        "source": "江山时序 · 1938年关内日占区、Cliopatria",
        "sourceUrl": url, "license": "GPL-3.0 · CC BY 4.0", "licenseUrl": LICENSE,
        "chronologySourceUrl": url,
        "scopeNote": "表示1938年末主要军事占领区域，武汉与广州于当年10月陷落。"}
