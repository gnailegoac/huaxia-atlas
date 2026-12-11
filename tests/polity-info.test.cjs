const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
for (const file of ['atlas-data', 'globe/annual-boundaries', 'globe/qin-boundaries',
  'globe/later-boundaries', 'globe/dated-corrections', 'globe/dated-places', 'globe/later-places',
  'globe/history', 'globe/regional-rulers', 'globe/ruler-facts', 'globe/polity-info']) {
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
  assert.equal(profile(-260,'魏').ruler,'魏安釐王');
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

test('polity cards reserve European place examples for important sites', () => {
  const region = {name:'法兰克王国',world:true,geometry:{type:'Polygon',coordinates:[
    [[0,43],[10,43],[10,52],[0,52],[0,43]],
    [[7,46],[9,46],[9,49],[7,49],[7,46]],
  ]}};
  const town = {name:'第十二里程碑',zone:'europe',rank:4,lon:6.3,lat:48.9};
  const important = {name:'主要城市',zone:'europe',rank:2,major:true,lon:4,lat:48};
  const excluded = {...important,name:'边界孔洞内的城址',lon:8};
  const frame = {year:633,regions:[region],places:[town,excluded,important]};
  assert.deepEqual(window.polityInfoAt(frame,region).places, [important.name]);
  assert.deepEqual(window.polityInfoAt({...frame,places:[town]},region).places, []);
});

test('dated seats have a source and use the same point shown on the globe', () => {
  for (const [year,name,capital,kind] of [
    [-1000,'周','镐京','都城'], [-384,'秦','雍','都城'], [-383,'秦','栎阳','都城'],
    [-351,'秦','栎阳','都城'], [-350,'秦','咸阳','都城'], [-260,'楚','陈','都城'],
    [-195,'南越','番禺','都城'], [200,'刘表','襄阳','治所'], [208,'辽东公孙氏','襄平','治所'],
    [236,'辽东公孙氏','襄平','治所'], [237,'燕（公孙渊）','襄平','都城'],
    [405,'西凉','酒泉','都城'], [696,'安西都护府','龟兹','治所'],
    [1231,'高丽','开京','都城'], [1232,'高丽','江都','都城'], [1270,'高丽','开京','都城'],
    [1394,'朝鲜','汉阳','都城'], [1399,'朝鲜','开京','都城'], [1405,'朝鲜','汉城','都城'],
  ]) {
    const frame = window.GLOBE_HISTORY.atYear(year);
    const info = window.polityInfoAt(frame,frame.regions.find(r => r.name === name));
    assert.equal(info.capital,capital,year+' '+name);
    assert.equal(info.capitalKind,kind);
    assert.ok(frame.places.includes(info.capitalPoints[0]));
    assert.equal(info.capitalPoints[0].name,capital);
    assert.match(info.capitalSourceUrl,/^https:/);
  }
  assert.match(profile(250,'高句丽').capitalStatus,/丸都山城与平地都邑/);
  assert.match(profile(-100,'匈奴').capitalStatus,/迁徙/);
});

test('regional capitals cannot inherit a world city with the same owner or place name', () => {
  for (const [year,name,capital] of [[250,'曹魏','洛阳'],[1500,'明','北京']]) {
    const region = {name};
    const frame = {year,regions:[region],places:[
      {world:true,kind:'都城',name:capital,capitalOf:name,from:year,to:year},
    ]};
    assert.equal(window.polityInfoAt(frame,region).capital,undefined);
  }
});
