const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
require('../dist/globe/pleiades-places.js');
require('../dist/globe/world-places.js');
const ancientSize = window.worldPlacesAt.all.length;
require('../dist/globe/modern-facts-data.js');
require('../dist/globe/modern-places.js');
require('../dist/globe/polity-info.js');

test('modern gazetteer can resolve cross-period searches before the boundary index is downloaded', () => {
  const catalog = window.worldPlacesAt.all;
  assert.ok(catalog.length > ancientSize);
  assert.ok(catalog.some(p => p.polity==='Palau' && p.name==='科罗尔' && p.from===1994));
  const beijing = window.worldPlacesAt(1949).find(p=>p.capitalPolities?.includes("People's Republic of China"));
  assert.equal(beijing.name,'北京');
  assert.deepEqual(window.worldPlacesAt(2001),[]);
  assert.ok(!window.worldPlacesAt(1644).some(p=>p.polity==="People's Republic of China"));
});

test('modern polity cards use year-end governments, contemporary capitals and local office titles', () => {
  require('../dist/globe/modern-boundaries.js');
  const profile=(year,key)=>{
    const regions=window.modernRegionsAt(year);
    const region=regions.find(r=>r.originalName===key);
    assert.ok(region,key+' '+year);
    return window.polityInfoAt({year,regions,places:window.worldPlacesAt(year,regions)},region);
  };
  assert.equal(profile(1645,'Qing Dynasty').ruler,'顺治帝福临');
  assert.equal(profile(1645,'Southern Ming').capital,'福州');
  const china=profile(2000,"People's Republic of China");
  assert.equal(china.capital,'北京');
  assert.ok(china.rulerRows.some(({kind,name})=>kind==='国家主席'&&name==='江泽民'));
  assert.ok(china.authorityRows.some(({role,name})=>role==='国务院总理'&&name==='朱镕基'));
  assert.equal(profile(2000,'United States of America').ruler,'比尔·克林顿');
  assert.equal(profile(1937,'Republic of China').capital,'重庆');
  assert.equal(profile(2000,'Union of Myanmar').capital,'仰光');
  assert.equal(profile(2000,'Palau').capital,'科罗尔');
  assert.equal(profile(2000,'Republic of Korea').capital,'汉城');
  assert.equal(profile(2000,'Nauru').capitalKind,'政府驻地（无指定首都）');
  assert.equal(profile(2000,'United Nations Transitional Administration in East Timor').capital,'帝力');
  assert.equal(profile(1990,'Federal Republic of Nigeria').capital,'拉各斯');
  assert.equal(profile(1991,'Federal Republic of Nigeria').capital,'阿布贾');
  assert.equal(profile(1996,'Kazakhstan').capital,'阿拉木图');
  assert.equal(profile(1997,'Kazakhstan').capital,'阿克莫拉');
  assert.equal(profile(1998,'Kazakhstan').capital,'阿斯塔纳');
  assert.deepEqual(new Set(profile(2000,'South Africa').seats.map(p=>p.kind)),new Set(['立法首都','行政首都','司法首都']));
});
