const test = require('node:test');
const assert = require('node:assert/strict');

global.window = {};
require('../dist/assets/geo/globe/hydro.js');
require('../dist/globe/world-physical.js');
const vectorElevation = window.globeElevation;
require('../dist/assets/geo/globe/tex-elevation.js');
const regionalElevation = window.globeElevation;
require('../dist/globe/world-elevation.js');

test('physical layers cover major river systems, ranges and natural lakes on multiple continents', () => {
  assert.equal(vectorElevation, undefined, 'vector overlays load without the elevation grids');
  const rivers = new Set(window.GLOBE_RIVERS.features.map(f => f.properties.name));
  const labels = new Map(window.GLOBE_TERRAIN.map(f => [f.name, f]));
  for (const name of ['尼罗河','亚马孙河','密西西比河','多瑙河','墨累河','恒河','长江']) {
    assert.ok(rivers.has(name), name);
    assert.equal(labels.get(name)?.kind, '河流', name);
  }
  assert.equal(labels.get('安第斯山脉').kind, '山脉');
  assert.equal(labels.get('大分水岭').kind, '山脉');
  assert.equal(labels.get('撒哈拉沙漠').kind, '沙漠');
  assert.equal(labels.get('亚马孙盆地').kind, '盆地');
  assert.equal(labels.get('青藏高原').kind, '高原');
  const lakes = window.GLOBE_LAKES.features.map(f => f.properties.name);
  for (const name of ['贝加尔湖','维多利亚湖','青海湖']) {
    assert.equal(lakes.filter(value => value === name).length, 1, name);
  }
});

test('modern relief uses the regional grid when available and the global NOAA sample elsewhere', () => {
  const sample = window.globeElevation;
  for (const [lon,lat] of [[88,30.5],[116,39.9],[121,25]]) {
    assert.deepEqual(sample(lon,lat), regionalElevation(lon,lat));
    assert.ok(Number.isFinite(sample(lon,lat).relief));
  }
  assert.deepEqual(sample(-68,-16.5), {elevation:4536,resolutionMinutes:30});
  assert.deepEqual(sample(-148.1,-19.7), {elevation:-4066,resolutionMinutes:30});
  assert.deepEqual(sample(180,0), sample(-180,0));
  assert.deepEqual(sample(-.01,12), sample(359.99,12));
  assert.deepEqual(sample(0,90).elevation, -4228);
  assert.equal(sample(0,91), null);
  assert.equal(sample(NaN,40), null);
});

test('European physical labels and their selectable rivers use Chinese names', () => {
  const nearby = window.GLOBE_TERRAIN.filter(p => p.lon>=-30 && p.lon<=63 && p.lat>=34 && p.lat<=74);
  assert.ok(nearby.length>75);
  for(const p of nearby){
    assert.match(p.name,/\p{Script=Han}/u);
    assert.doesNotMatch(p.name,/[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}]/u);
  }
  for(const [original,chinese] of [
    ['Nederrijn','下莱茵河'],['IJssel','艾瑟尔河'],['Waal','瓦尔河'],['Severnaya Dvina','北德维纳河'],
    ['Bratul Sulina','苏利纳汊河'],['Borcea','博尔恰汊河'],
  ]){
    const label=nearby.find(p=>p.aliases?.includes(original));
    const river=window.GLOBE_RIVERS.features.find(f=>f.properties.aliases?.includes(original));
    assert.equal(label?.name,chinese,original);
    assert.equal(river?.properties.name,chinese,original);
  }
  assert.ok(window.GLOBE_TERRAIN.some(p=>p.name==='瓦尔河'&&p.aliases?.includes('Vaal')&&p.lat<0));
});
