const assert = require('node:assert/strict');
const test = require('node:test');
global.window = {};
require('../dist/globe/pleiades-places.js');
require('../dist/globe/world-places.js');
const placesAt = window.worldPlacesAt;

function lookup(year,name) {return placesAt(year).find(p=>p.name===name || p.aliases.includes(name));}
function facts(year,originalName) {return window.worldPolityFactsAt({places:placesAt(year)}, {originalName});}

test('the international gazetteer has sourced, dated names and archaeological sites in six regions', () => {
  const zones = ['africa','asia','europe','north-america','oceania','south-america'];
  for (const year of [-3000,250,1000,1490,1644]) {
    assert.deepEqual([...new Set(placesAt(year).map(p=>p.zone))].sort(),zones,String(year));
  }
  assert.ok(lookup(-3000,'Harappa').nameBasis==='现代考古名称');
  assert.ok(lookup(-3000,'Uruk').nameBasis==='现代考古名称');
  assert.ok(lookup(-3000,'Memphis').nameBasis==='现代考古名称');
  assert.ok(lookup(1644,'Lapaha').nameBasis==='现代考古名称');
  assert.ok(placesAt.all.every(p=>p.world && p.from<=p.to && p.to<=1644
    && Number.isInteger(p.from) && Number.isInteger(p.to) && p.name && p.source
    && p.sourceUrl.startsWith('https://') && Math.abs(p.lat)<=90 && Math.abs(p.lon)<=180));
  for (const year of [0,1645,-1700001,1234.5]) assert.deepEqual(placesAt(year),[]);
});

test('city and capital names change at the documented year even when the coast misses the point', () => {
  assert.equal(lookup(329,'Byzantion').name,'拜占庭');
  assert.equal(lookup(330,'Constantinople').name,'君士坦丁堡');
  assert.equal(facts(1452,'Byzantine Empire').capital,'君士坦丁堡');
  assert.equal(facts(1453,'Ottoman Empire').capital,'君士坦丁尼耶');
  assert.equal(facts(762,'Abbasid Caliphate').capital,'和平城');
  assert.equal(facts(836,'Abbasid Caliphate').capital,'萨迈拉');
  assert.equal(facts(892,'Abbasid Caliphate').capital,'巴格达');
  assert.ok(lookup(1258,'巴格达')&&!facts(1258,'Abbasid Caliphate').capital);
  assert.ok(!lookup(968,'Cairo')&&lookup(969,'Cairo'));
  assert.equal(facts(973,'Fatimid Caliphate').capital,'开罗');
  assert.equal(facts(1644,'Tokugawa Shogunate').capitalKind,'幕府驻地');
});

test('sites in the Americas and Pacific preserve change of status and chronological limits', () => {
  assert.equal(facts(1520,'Aztec Triple Alliance').capital,'特诺奇蒂特兰');
  assert.ok(lookup(1521,'Tenochtitlan')&&!facts(1521,'Aztec Triple Alliance').capital);
  assert.equal(lookup(1524,'Mexico City').name,'墨西哥城');
  assert.equal(facts(1532,'Inca Empire').capital,'库斯科');
  assert.ok(lookup(1533,'Cuzco')&&!facts(1533,'Inca Empire').capital);
  assert.ok(!lookup(1020,'L’Anse aux Meadows')&&lookup(1021,'L’Anse aux Meadows')&&!lookup(1022,'L’Anse aux Meadows'));
  assert.equal(facts(1300,'Saudeleur Dynasty').capital,'南马都尔王廷遗址');
  assert.equal(facts(1644,'Tuʻi Tonga').capital,'拉帕哈王廷遗址');
});

test('Pleiades periods cite the name itself and select at most one historical form at each site', () => {
  const corpus=placesAt.all.filter(p=>p.license==='CC BY 3.0');
  assert.ok(corpus.length>700);
  for (const year of placesAt.changeYears) {
    const seen=new Set();
    for (const point of placesAt(year).filter(p=>p.license==='CC BY 3.0')) {
      const match=point.sourceUrl.match(/^https:\/\/pleiades\.stoa\.org\/places\/(\d+)\/[^/]+$/u);
      assert.ok(match,point.sourceUrl);
      assert.ok(!seen.has(match[1]),year+' '+point.name);
      seen.add(match[1]);
    }
  }
});

test('every dated place name and modern location displays in Chinese', () => {
  function check(name, modern, source) {
    for (const label of [name, modern].filter(Boolean)) {
      assert.match(label, /\p{Script=Han}/u, source);
      assert.doesNotMatch(label.replace(/\p{Script=Han}/gu, ''), /\p{L}/u, source + ' ' + label);
    }
  }
  // Include source rows superseded by curated cities as well as labels shown on the map.
  for (const row of window.PLEIADES_PLACE_ROWS) check(row[2], row[3], row[7] + '/' + row[8]);
  for (const place of placesAt.all) check(place.name, place.modern, place.sourceUrl);
});

test('non-European places keep their dated names and original searchable spellings', () => {
  assert.equal(lookup(200,'Prophthasía').name, '普罗普塔西亚');
  assert.equal(lookup(301,'Propasta').name, '普罗帕斯塔');
  const bakare = lookup(200,'Bakare');
  assert.equal(bakare.name, '巴卡雷');
  assert.equal(bakare.modern, '普拉卡德');
  for (const spelling of ['Pirakkād','Purakkaadu','Purakkad']) assert.equal(lookup(200,spelling), bakare);
  assert.equal(lookup(200,'Omboi').name, '翁博伊');
  assert.equal(lookup(301,'Ambos').name, '安博斯');
});

test('translated names follow dated sources and keep historical and modern spellings searchable', () => {
  const earlier = lookup(300, 'Atuatuca Tungrorum');
  const later = lookup(301, 'Atuaca');
  assert.equal(earlier.name, '通格里人的阿图阿图卡');
  assert.equal(later.name, '阿图阿卡');
  assert.equal(lookup(301, later.name), later);
  assert.equal(earlier.lon, later.lon);
  assert.equal(earlier.lat, later.lat);
  assert.match(earlier.sourceUrl, /\/108765\/atuatuca-tungrorum$/u);
  assert.match(later.sourceUrl, /\/108765\/atuaca$/u);
  const modern = lookup(250, 'Urspring');
  assert.equal(modern, lookup(250, 'Ad Lunam'));
  assert.equal(modern.modern, '德国 · 乌尔施普灵');
  assert.equal(lookup(250, 'Parutyne'), lookup(250, 'Parutino'));
  assert.equal(lookup(250, 'Parutyne').modern, '乌克兰 · 帕鲁季涅');
  assert.equal(lookup(-119, 'Col. Narbo Martius'), undefined);
  assert.equal(lookup(-118, 'Col. Narbo Martius').name, '纳尔博马尔提乌斯殖民城');
});
