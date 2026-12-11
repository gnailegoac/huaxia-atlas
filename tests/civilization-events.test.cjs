const test = require('node:test');
const assert = require('node:assert/strict');
const {loadAtlas} = require('../tools/atlas-year-states.cjs');

const atlas = loadAtlas();
const {all, atYear} = atlas.ATLAS_CIVILIZATION_EVENTS;
const {firstYear, lastYear, atYear: historicalFrame} = atlas.GLOBE_HISTORY;
const {areas, nearArea} = atlas.WORLD_NAVIGATION;

test('civilization events have sources, gazetteer views and drawable contemporary regions', () => {
  let previous = firstYear;
  const seen = new Set();
  for (const event of all) {
    const {year, title, detail, regions, location, area, source, sourceUrl, approximate, from, to} = event;
    assert.ok(Number.isInteger(year) && year !== 0 && year >= previous && year <= lastYear, year);
    previous = year;
    assert.ok(title && detail && source);
    assert.equal(new URL(sourceUrl).protocol, 'https:');
    const id = year + '/' + title;
    assert.ok(!seen.has(id), id);
    seen.add(id);
    assert.ok(atYear(year).includes(event));
    assert.ok(areas[area], area);
    assert.equal(location.length, 2);
    assert.ok(location.every(Number.isFinite));
    assert.ok(nearArea(area, ...location), id);
    if (from !== undefined || to !== undefined) {
      assert.ok(Number.isInteger(from) && Number.isInteger(to));
      assert.ok(from <= year && year <= to && approximate, id);
    }
    assert.ok(Array.isArray(regions));
    assert.equal(new Set(regions).size, regions.length);
    const frame = historicalFrame(year);
    for (const name of regions) {
      const matches = frame.regions.filter(region => region.name === name);
      assert.ok(matches.length > 0, id + ' / ' + name);
      assert.ok(matches.every(region => region.label?.length === 2 &&
        (region.geometry?.coordinates.length || region.ring?.length)), id + ' / ' + name);
    }
  }
});

test('an approximate event marks its representative year and preserves its dating interval', () => {
  const [printing] = atYear(1045);
  assert.deepEqual([printing.from, printing.to], [1041, 1048]);
  assert.match(printing.title, /毕昇/);
  assert.equal(printing.approximate, true);
  assert.deepEqual(printing.regions, ['北宋']);
  for (let year = printing.from; year <= printing.to; year++) {
    if (year !== printing.year) assert.ok(!atYear(year).includes(printing));
  }
  assert.ok(atYear(-3200)[0].approximate);
  assert.ok(atYear(1275)[0].approximate);
  assert.equal(atYear(-221)[0].approximate, undefined);
  assert.deepEqual(atYear(0), []);
});

test('the 628 event locates the attested Gurjara polity at Bhillamala', () => {
  const [event] = atYear(628);
  assert.match(event.title, /零与负数/);
  assert.equal(event.politySite.name, '瞿折罗国');
  assert.equal(event.politySite.place, '毗罗摩罗');
  assert.equal(new URL(event.politySite.sourceUrl).protocol, 'https:');
  assert.deepEqual(event.location, [72.27, 25]);
  assert.deepEqual(event.regions, []);
  assert.ok(!atYear(627).includes(event) && !atYear(629).includes(event));
});

test('same-year events retain distinct places and only supported year-end territories', () => {
  const iberia = atYear(1492).find(event => event.area === 'europe');
  const caribbean = atYear(1492).find(event => event.area === 'northamerica');
  assert.deepEqual(iberia.regions, ['卡斯蒂利亚王冠领']);
  assert.deepEqual(caribbean.regions, []);
  assert.deepEqual(atYear(622)[0].regions, []);
  assert.deepEqual(atYear(1347)[0].regions, ['西西里王国']);
  assert.deepEqual(atYear(1453)[0].regions, ['奥斯曼帝国']);
  assert.deepEqual(atYear(1521)[0].regions, ['西班牙帝国']);
});

test('deep prehistory and the closing year are reachable, including sites without a polity', () => {
  const stoneTools = atYear(firstYear).find(event => event.title.includes('奥杜威'));
  assert.equal(stoneTools.area, 'africa');
  assert.deepEqual(stoneTools.regions, []);
  assert.equal(stoneTools.approximate, true);
  assert.ok(atYear(1644).some(event => event.title.includes('北京')));
  assert.ok(atYear(lastYear).some(event => event.title.includes('人类基因组')));
});

test('independent works in 1543 keep their own sources and contemporary territories', () => {
  const astronomy = atYear(1543).find(event => event.title.includes('天体运行论'));
  const anatomy = atYear(1543).find(event => event.title.includes('人体的构造'));
  assert.deepEqual(astronomy.regions, ['雅盖洛王朝']);
  assert.deepEqual(anatomy.regions, ['旧瑞士邦联']);
  assert.deepEqual(anatomy.location, [7.588, 47.56]);
  assert.notEqual(astronomy.sourceUrl, anatomy.sourceUrl);
  assert.notDeepEqual(astronomy.location, anatomy.location);
});

test('Chinese-history additions keep their scope and dating on each individual event', () => {
  const classics = atYear(653).find(event => event.title.includes('五经正义'));
  const code = atYear(653).find(event => event.title.includes('永徽律疏'));
  assert.equal(classics.scope, '华夏大事');
  assert.equal(code.scope, undefined);
  assert.deepEqual(classics.regions, ['唐']);
  assert.deepEqual(code.regions, ['唐']);

  const tea = atYear(780).find(event => event.title.includes('茶经'));
  const tax = atYear(780).find(event => event.title.includes('两税法'));
  assert.equal(tea.scope, tax.scope);
  assert.equal(tax.scope, '华夏大事');
  assert.ok(tea.approximate);
  assert.equal(tax.approximate, undefined);
});

test('same-year Chinese and overseas events retain separate territories', () => {
  const opera = atYear(1545).find(event => event.scope === '华夏大事');
  const silver = atYear(1545).find(event => event.title.includes('波托西'));
  assert.deepEqual(opera.regions, ['明']);
  assert.deepEqual(silver.regions, ['西班牙帝国']);
  assert.deepEqual(atYear(-209).find(event => event.title.includes('大泽乡')).regions, ['秦', '楚']);
});

test('modern multi-event years point to the contemporary governments and sites', () => {
  const at = (year, text) => atYear(year).find(event => event.title.includes(text));
  assert.deepEqual(at(1947, '印度与巴基斯坦').regions, ['印度自治领','巴基斯坦']);
  assert.deepEqual(at(1989, '柏林墙').regions, ['柏林（分区占领）']);
  assert.deepEqual(at(1989, '万维网').regions, ['瑞士联邦']);
  assert.deepEqual(at(1989, '北京').regions, ['中华人民共和国']);
  assert.deepEqual(at(1999, '澳门').regions, ['中华人民共和国']);
});

function coversPoint({geometry}, [lon, lat]) {
  function inside(ring) {
    let hit = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[j], [bx, by] = ring[i];
      if ((ay > lat) !== (by > lat) && lon < ax + (bx - ax) * (lat - ay) / (by - ay)) hit = !hit;
    }
    return hit;
  }
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  return polygons.some(([outer, ...holes]) => inside(outer) && !holes.some(inside));
}

test('every modern civilization event locates its gold polity, including sites and cross-border events', () => {
  // Preserve the real event coordinates where coast simplification cuts off a
  // town, launch site or barrier island. Each inland check is within 12 km.
  const coasts = new Map([
    ['苏伊士运河通航', [[32.3, 31.26], [32.26, 31.19], '埃及赫迪夫领']],
    ['莱特兄弟完成受控的动力飞行', [[-75.674, 36.016], [-75.73, 35.96], '美国']],
    ['甘地步行到海边抗议食盐专卖', [[72.8, 20.89], [72.90, 20.87], '英属印度']],
    ['以色列在特拉维夫宣布建国', [[34.771, 32.062], [34.81, 32.065], '以色列']],
    ['阿波罗11号启程完成人类首次登月', [[-80.604, 28.608], [-80.63, 28.608], '美国']],
  ]);
  const attestedSites = new Map([
    ['清俄签订《尼布楚条约》', ['俄罗斯沙皇国', '尼布楚堡', [116.61, 51.93], ['清', '俄罗斯沙皇国']]],
    ['武昌起义引发辛亥革命', ['湖北军政府', '武昌', [114.306, 30.545], []]],
    ['布尔什维克在彼得格勒推翻临时政府', ['俄国苏维埃政府', '彼得格勒', [30.314, 59.941], []]],
  ]);
  for (const event of all.filter(e => e.year > 1644)) {
    const {year, title, location, regions, politySite} = event;
    const frame = historicalFrame(year);
    const owners = point => frame.regions.filter(region => coversPoint(region, point)).map(r => r.name);
    const matched = owners(location);
    if (attestedSites.has(title)) {
      const [name, place, expectedLocation, expectedRegions] = attestedSites.get(title);
      assert.deepEqual([politySite?.name, politySite?.place, location, regions], [name, place, expectedLocation, expectedRegions], title);
      assert.ok(politySite.source && new URL(politySite.sourceUrl).protocol === 'https:', title);
    } else if (title === '联大通过第2758号决议') {
      assert.deepEqual(location, [-73.968, 40.75]);
      assert.deepEqual(regions, ['中华人民共和国']);
      assert.deepEqual(matched, ['美国']);
    } else if (coasts.has(title)) {
      const [site, inland, name] = coasts.get(title);
      assert.deepEqual(location, site, title);
      assert.deepEqual(regions, [name], title);
      assert.ok(!matched.length || matched.includes(name), title);
      assert.ok(owners(inland).includes(name), title);
    } else {
      assert.ok(regions.some(name => matched.includes(name)), year + ' ' + title + ' / ' + matched.join('、'));
    }
  }
});
