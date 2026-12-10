const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
for (const file of ['atlas-data', 'globe/annual-boundaries', 'globe/qin-boundaries',
  'globe/later-boundaries', 'globe/dated-corrections', 'globe/dated-places', 'globe/later-places', 'globe/history', 'globe/polity-info']) {
  require('../dist/' + file + '.js');
}
function profile(year, name) {
  const frame = window.GLOBE_HISTORY.atYear(year);
  return window.polityInfoAt(frame, frame.regions.find(region => region.name === name));
}

test('the three states in the same year have separately attested capitals and rulers', () => {
  for (const [name,capital,ruler] of [['曹魏','洛阳','曹芳'],['蜀汉','成都','刘禅'],['孙吴','建业','孙权']]) {
    const info = profile(250,name);
    assert.equal(info.capital,capital);
    assert.equal(info.ruler,ruler);
    assert.equal(info.year,250);
    assert.ok(info.capitalSourceUrl && info.rulerSourceUrl && info.factsSourceUrl);
    assert.ok(!info.places.includes(capital));
  }
  assert.equal(profile(263,'蜀汉'),null);
  assert.equal(profile(266,'曹魏'),null);
  assert.equal(profile(266,'西晋').ruler,'司马炎');
});

test('changes of seat, city names and uncertain transitions follow the chosen year', () => {
  assert.equal(profile(-260,'秦').capital,'咸阳');
  assert.equal(profile(-260,'楚').capital,'陈');
  assert.equal(profile(-260,'魏').ruler,undefined);
  assert.equal(profile(9,'新').capital,'常安');
  assert.equal(profile(189,'汉廷').capital,'雒阳');
  assert.equal(profile(196,'汉廷').capital,'许');
  assert.equal(profile(228,'孙吴').capital,'武昌');
  assert.equal(profile(229,'孙吴').capital,'建业');
  assert.equal(profile(265,'孙吴').capital,'武昌');
  assert.equal(profile(266,'孙吴').capital,undefined);
  assert.equal(profile(267,'孙吴').capital,'建业');
  assert.equal(profile(312,'西晋').capital,undefined);
  assert.equal(profile(313,'西晋').capital,'长安');
  assert.equal(profile(419,'东晋').capital,'建康');
  assert.equal(profile(420,'刘宋').capital,'建康');
});

test('local polities and separately sourced neighbours retain their own map provenance', () => {
  const g = profile(263,'高句丽'), wei = profile(263,'曹魏');
  assert.match(g.boundarySourceUrl,/jiangshan-map/);
  assert.match(wei.boundarySourceUrl,/swordandstate/);
  assert.ok(g.boundaryFrom <= 263 && 263 <= g.boundaryTo);
  assert.equal(g.capital,undefined);
});

test('mapped places exclude polygon holes and capitals and do not transfer ownership claims', () => {
  const ring = (a,b,c,d) => [[a,b],[c,b],[c,d],[a,d],[a,b]];
  const region = {name:'待考',geometry:{type:'MultiPolygon',coordinates:[
    [ring(0,0,10,10),ring(3,3,7,7)], [ring(20,0,25,5)],
  ]}};
  const frame = {year:50,regions:[region],places:[
    {name:'甲',lon:2,lat:2}, {name:'乙',lon:4,lat:4,kind:'都城'}, {name:'甲',lon:2,lat:2},
    {name:'丙',lon:22,lat:3,kind:'都城'}, {name:'丁',lon:40,lat:40},
  ]};
  const info = window.polityInfoAt(frame,region);
  assert.equal(info.capital,undefined);
  assert.deepEqual(info.places,['甲','丙']);
  assert.equal(window.polityInfoAt(frame,null),null);
  assert.equal(window.polityInfoAt(frame,{...region}),null);
});
