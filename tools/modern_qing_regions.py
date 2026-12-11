"""Regional correction for the lower Yangtze and Fujian during the Qing conquest.
SPDX-License-Identifier: GPL-3.0-only

The global annual source keeps Nanjing in Southern Ming through 1652. Jiangshan's
first post-1644 polity sheet includes Nanjing but moves the southern front into
Fujian too early for 1645. Work only inside the existing two-polity land coverage.
Administrative boundaries from the upstream package are never used.
"""

import json
from functools import lru_cache

from shapely.geometry import Polygon, shape

from build_period_atlas import LICENSE, REPO, REVISION, as_polygons, fetch


QING = "Qing Dynasty"
MING = "Southern Ming"
LONGWU = "https://www.dpm.org.cn/court/event/159831.html"
FUZHOU = "https://fz.fjdsfzw.org.cn/wap/2010-06-13/content_8613.html"

# This is a geographic limit on the regional review, not a reconstructed
# national frontier. It follows the hill country east of the middle Yangtze
# and the Wuyi uplands, leaving the shifting occupations of Jiangxi, Hunan
# and the southwest to the independently dated global layer. Offshore vertices
# only close the window; the transfer itself is clipped to mapped polity land.
SOUTHEAST = Polygon([
    (116.1,34.6), (116.2,33.3), (116.4,32.1), (116.38,31.28),
    (116.72,30.65), (116.74,30.03), (117.25,29.66), (117.69,29.31),
    (118.11,29.15), (118.35,28.76), (118.40,28.35), (117.95,27.83),
    (117.79,27.79), (117.63,27.45), (117.29,27.10), (116.92,26.87),
    (116.66,26.55), (116.52,26.20), (116.51,25.85), (116.76,25.48),
    (117.05,25.18), (117.50,24.76), (118.15,24.30), (122.8,25.2),
    (123.0,34.8),
])

# In December 1645 the Lu court still held Shaoxing and the Longwu court
# Fuzhou. Follow the lower Qiantang between the Hangzhou side and the Shaoxing
# side. Beyond the documented river front keep the correction in the Anhui/
# northern Zhejiang hinterland; do not push the later sheet across Fujian.
JIANGNAN_1645 = Polygon([
    (115.5,35.0), (115.5,30.25), (116.4,30.12), (117.2,29.93),
    (117.88,29.87), (118.37,29.92), (118.87,30.02), (119.43,30.14),
    (119.79,30.15), (119.96,30.07), (120.08,30.13), (120.15,30.18),
    (120.19,30.22), (120.28,30.28), (120.39,30.35), (120.58,30.35),
    (120.79,30.34), (121.11,30.30), (122.2,30.4), (123.5,31.0),
    (123.5,35.0),
])


@lru_cache(maxsize=None)
def _mapped_transfer_area(cache, snapshot, first_year):
    path = f"data/atlas/qing/{snapshot}.geojson"
    data = json.loads(fetch(path, cache / (snapshot + ".json")).read_bytes())
    if "清" not in data["snapshot"]["polities"]:
        raise ValueError(f"Missing Qing polity in {snapshot}")
    feature = next(f for f in data["features"] if f["id"] == "清")
    if feature["properties"].get("role") != "main" or "category" in feature["properties"]:
        raise ValueError(f"Expected a polity outline in {snapshot}")
    donor = as_polygons(shape(feature["geometry"])).intersection(SOUTHEAST)
    return donor.intersection(JIANGNAN_1645) if first_year else donor


def early_qing_regions(year, cache, qing_geometry, ming_geometry):
    """Return complete replacement outlines for the two existing entities."""
    if not 1645 <= year <= 1652:
        return []
    cache.mkdir(parents=True, exist_ok=True)
    snapshot = "s_qing_a0" if year < 1652 else "s_qing_1652"
    source_area = _mapped_transfer_area(cache, snapshot, year == 1645)
    qing = as_polygons(qing_geometry)
    ming = as_polygons(ming_geometry)
    transfer = as_polygons(ming.intersection(source_area))
    if transfer.is_empty:
        raise ValueError(f"Empty Jiangnan correction for {year}")
    credit = {
        "source": "Seshat Cliopatria（CC BY 4.0）与江山时序·清初政权分期轮廓",
        "sourceUrl": f"{REPO}/blob/{REVISION}/data/atlas/qing/{snapshot}.geojson",
        "license": "GPL-3.0；原全球图层 CC BY 4.0", "licenseUrl": LICENSE,
        "chronologySourceUrl": LONGWU if year == 1645 else FUZHOU,
        "scopeNote": ("清已入南京、杭州，鲁王守绍兴，隆武帝驻福州。钱塘江一线据年末形势概绘，内陆交界仍系分期估计。"
                      if year == 1645 else
                      "清已控制南京与福州。江浙闽大陆据本阶段政权图概绘，沿海岛屿和地方据点另有反复。"),
    }
    return [
        (QING, "清", as_polygons(qing.union(transfer)), credit),
        (MING, "南明", as_polygons(ming.difference(transfer)), credit),
    ]
