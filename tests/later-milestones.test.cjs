const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
for (const asset of [
  'atlas-data', 'globe/annual-boundaries', 'globe/qin-boundaries',
  'globe/later-boundaries', 'globe/dated-corrections', 'globe/dated-places',
  'globe/later-places', 'globe/history', 'globe/milestones',
]) require('../dist/' + asset + '.js');

const {atYear} = window.GLOBE_HISTORY;
const milestones = window.ATLAS_MILESTONES.filter(item => item.year > 420 && item.year <= 1644);

// Each point is independent of the atlas polygon and label anchor. For 高昌 and
// 大理 the preceding regional outline cannot identify the individual local polity.
const transfers = [
  [439, '姑臧', 102.63, 37.92, '北凉', '北魏'],
  [577, '邺', 114.62, 36.32, '北齐', '北周'],
  [589, '建康', 118.80, 32.05, '南陈', '隋'],
  [621, '洛阳', 112.47, 34.68, '郑（王世充）', '唐'],
  [640, '高昌', 89.53, 42.85, null, '安西都护府（西州）'],
  [690, '神都', 112.47, 34.68, '唐', '武周'],
  [907, '汴州', 114.34, 34.80, '宣武藩镇', '后梁'],
  [936, '晋阳', 112.43, 37.74, '后唐', '后晋'],
  [960, '开封', 114.34, 34.80, '后周', '北宋'],
  [979, '晋阳', 112.43, 37.74, '北汉', '北宋'],
  [1038, '兴庆府', 106.23, 38.47, '定难军', '西夏'],
  [1127, '扬州', 119.43, 32.40, '北宋', '南宋'],
  [1227, '兴庆府', 106.23, 38.47, '西夏', '大蒙古国'],
  [1234, '蔡州', 114.36, 33.01, '金', '大蒙古国'],
  [1271, '中都', 116.35, 39.88, '大蒙古国', '元'],
  [1276, '临安', 120.16, 30.25, '南宋', '元'],
  [1368, '大都', 116.39, 39.92, '元', '明'],
  [1382, '大理', 100.16, 25.69, null, '明'],
  [1644, '北京', 116.39, 39.92, '明', '清'],
  [1644, '南京', 118.80, 32.05, '明', '南明'],
  [1644, '西安', 108.94, 34.26, '李自成部', '大顺'],
  [1644, '成都', 104.06, 30.65, '明', '大西'],
];

function ownersAt(year, longitude, latitude) {
  function ringContains(ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[j], [bx, by] = ring[i];
      if ((ay > latitude) !== (by > latitude) &&
          longitude < ax + (bx - ax) * (latitude - ay) / (by - ay)) inside = !inside;
    }
    return inside;
  }
  return atYear(year).regions.filter(({geometry}) => {
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    return polygons.some(([outer, ...holes]) => ringContains(outer) && !holes.some(ringContains));
  }).map(({name}) => name);
}

test('later milestone years reflect territorial changes at documented locations', () => {
  for (const [year, city, longitude, latitude, before, after] of transfers) {
    const earlier = ownersAt(year - 1, longitude, latitude);
    const later = ownersAt(year, longitude, latitude);
    if (before) assert.deepEqual(earlier, [before], `${year - 1} ${city}`);
    assert.ok(!earlier.includes(after), `${year - 1} ${city}: ${earlier}`);
    assert.deepEqual(later, [after], `${year} ${city}`);
  }
  // The Later Jin court already ruled Jinyang in 936. Luoyang fell in January 937.
  assert.ok(!ownersAt(936, 112.47, 34.68).includes('后晋'));
  assert.deepEqual(ownersAt(937, 112.47, 34.68), ['后晋']);
});

test('the 494, 1421 and 1616 shortcuts lead to the dated capitals', () => {
  for (const [year, polity, city] of [
    [493,'北魏','平城'], [494,'北魏','洛阳'], [1420,'明','应天府'],
    [1421,'明','北京'], [1616,'后金','赫图阿拉'],
  ]) {
    const frame = atYear(year);
    assert.equal(window.laterPolityFactsAt(frame, polity).capital, city, `${year} ${polity}`);
  }
  assert.ok(!atYear(1615).regions.some(region => region.name === '后金'));
  assert.match(ownersAt(1616, 124.90, 41.72).join(), /后金/);
});

test('the Song court at Yashan disappears in 1279', () => {
  const isSongCourt = place => place.name === '崖山' && place.capitalOf === '南宋' && place.kind === '行在';
  assert.ok(atYear(1278).places.some(isSongCourt));
  assert.ok(!atYear(1279).places.some(isSongCourt));
  assert.deepEqual(ownersAt(1279, 113.05, 22.25), ['元']);
});

test('every shortcut from the Southern Dynasties through the Ming has a territorial or capital check', () => {
  const expected = [...new Set([...transfers.map(row => row[0]), 494, 1279, 1421, 1616])].sort((a, b) => a - b);
  assert.deepEqual(milestones.map(item => item.year), expected);
  assert.deepEqual([...new Set(milestones.map(item => item.group))],
    ['南北朝','隋唐','五代十国','宋辽金夏','蒙元','明']);
});

test('modern Chinese and world shortcuts reach their individual dated events', () => {
  const {loadAtlas} = require('../tools/atlas-year-states.cjs');
  const atlas = loadAtlas();
  const modern = [...atlas.ATLAS_MILESTONES, ...atlas.WORLD_NAVIGATION.milestones].filter(item => item.year > 1644);
  for (const item of modern) {
    const events = atlas.ATLAS_CIVILIZATION_EVENTS.atYear(item.year);
    if (item.year === 1707) {
      assert.ok(atlas.GLOBE_HISTORY.atYear(1707).regions.some(region => region.name === '大不列颠王国'));
    } else {
      assert.ok(events.some(event => event.title === item.title), item.title);
    }
  }
  assert.ok(modern.some(item => item.year === 1999));
});
