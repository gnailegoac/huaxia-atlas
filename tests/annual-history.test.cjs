const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
for (const asset of [
  'atlas-data', 'globe/annual-boundaries', 'globe/qin-boundaries',
  'globe/dated-corrections', 'globe/dated-places', 'globe/history',
]) require('../dist/' + asset + '.js');
const {atYear, frames} = window.GLOBE_HISTORY;
const hasRegion = (year, name) => atYear(year).regions.some(region => region.name === name);
const hasPlace = (year, name, kind) => atYear(year).places.some(place =>
  place.name === name && (!kind || place.kind === kind));

function ownersAt(year, longitude, latitude) {
  function inside(ring) {
    let contained = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[j], [bx, by] = ring[i];
      if ((ay > latitude) !== (by > latitude) &&
          longitude < (bx - ax) * (latitude - ay) / (by - ay) + ax) contained = !contained;
    }
    return contained;
  }
  return atYear(year).regions.filter(region => {
    const geometry = region.geometry;
    const parts = geometry.type === 'MultiPolygon' ? geometry.coordinates : [geometry.coordinates];
    return parts.some(([exterior, ...holes]) => inside(exterior) && !holes.some(inside));
  }).map(region => region.name);
}

test('valid dates resolve to their own year, including original gaps and the BCE/CE transition', () => {
  for (const y of [-1700000,-1699999,-5000,-259,-1,1,192,249,250,251,419,420]) {
    const frame = atYear(y);
    assert.equal(frame.year,y);
    assert.ok(frame.eraName && frame.coverageLabel);
  }
  for (const y of [-1700001,0,421,1.5,NaN]) assert.throws(() => atYear(y),RangeError);
  assert.deepEqual(frames.map(f=>f.year),[...new Set(frames.map(f=>f.year))].sort((a,b)=>a-b));
});

test('archaeological dates do not acquire a later polity or an undocumented place', () => {
  assert.deepEqual(atYear(-3001).regions,[]);
  assert.ok(hasPlace(-3001,'良渚古城遗址'));
  assert.ok(!hasPlace(-6000,'良渚古城遗址'));
  assert.ok(hasPlace(-1700,'二里头遗址'));
});

test('the state of Shu disappears in 263 and Wei gives way to Jin in 266 CE', () => {
  assert.ok(hasRegion(262,'蜀汉'));
  assert.ok(!hasRegion(263,'蜀汉'));
  assert.ok(hasRegion(263,'曹魏') && hasRegion(265,'曹魏'));
  assert.ok(!hasRegion(266,'曹魏') && hasRegion(266,'西晋'));
  assert.ok(hasRegion(279,'孙吴'));
  assert.ok(!hasRegion(280,'孙吴') && hasRegion(280,'西晋'));
});

test('Qin conquests change the land at each city in the documented year', () => {
  const handan = [114.48,36.61], dai = [114.69,39.85], linzi = [118.34,36.83];
  assert.deepEqual(ownersAt(-229,...handan), ['赵']);
  assert.deepEqual(ownersAt(-228,...handan), ['秦']);
  assert.deepEqual(ownersAt(-228,...dai), ['代']);
  assert.deepEqual(ownersAt(-222,...dai), ['秦']);
  assert.deepEqual(ownersAt(-222,...linzi), ['齐']);
  assert.deepEqual(ownersAt(-221,...linzi), ['秦']);
});

test('the loss of Shu, Guanzhong and the Jin succession affect different cities', () => {
  const chengdu = [104.07,30.67], changan = [108.86,34.34], luoyang = [112.5,34.72];
  assert.deepEqual(ownersAt(262,...chengdu), ['蜀汉']);
  assert.deepEqual(ownersAt(263,...chengdu), ['曹魏']);
  assert.deepEqual(ownersAt(417,...changan), ['东晋']);
  assert.deepEqual(ownersAt(418,...changan), ['夏']);
  assert.deepEqual(ownersAt(419,...luoyang), ['东晋']);
  assert.deepEqual(ownersAt(420,...luoyang), ['刘宋']);
  assert.deepEqual(ownersAt(420,...changan), ['夏']);
});

test('Liaodong changes hands while the neighbouring Goguryeo capital stays outside', () => {
  const xiangping = [123.18,41.27], gungnae = [126.18,41.13];
  assert.deepEqual(ownersAt(236,...xiangping), ['辽东公孙氏']);
  assert.deepEqual(ownersAt(237,...xiangping), ['燕（公孙渊）']);
  assert.deepEqual(ownersAt(238,...xiangping), ['曹魏']);
  for (const year of [190,220,237,238,263,279]) {
    assert.deepEqual(ownersAt(year,...gungnae), ['高句丽']);
  }
  assert.ok(hasPlace(257,'寿春','诸葛诞据城') && !hasPlace(258,'寿春','诸葛诞据城'));
});

test('point names can change independently of the borders', () => {
  assert.ok(hasPlace(8,'长安') && hasPlace(9,'常安') && hasPlace(23,'长安'));
  assert.ok(hasPlace(219,'雒阳') && !hasPlace(219,'洛阳'));
  assert.ok(hasPlace(220,'洛阳') && !hasPlace(220,'雒阳'));
  assert.ok(hasPlace(220,'许') && hasPlace(221,'许昌'));
  assert.ok(hasPlace(265,'武昌','都城') && hasPlace(267,'建业','都城'));
  assert.ok(hasPlace(282,'建邺') && hasPlace(313,'建康'));
  assert.ok(atYear(420).era === 'liusong');
});
