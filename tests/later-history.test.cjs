const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
for (const file of [
  'atlas-data', 'globe/annual-boundaries', 'globe/qin-boundaries', 'globe/later-boundaries',
  'globe/dated-corrections', 'globe/dated-places', 'globe/later-places', 'globe/history'
]) require('../dist/' + file + '.js');

const history = window.GLOBE_HISTORY;

test('every year after 420 has one dated map, independently dated places, and a navigable period', () => {
  assert.equal(history.lastYear, 1644);
  const catalog = window.laterAtlasAt.changeYears;
  assert.equal(catalog[0], 421);
  assert.deepEqual(catalog, [...new Set(catalog)].sort((a,b) => a-b));
  const searchable = new Set(history.frames.map(frame => frame.year));
  for (const [i, year] of catalog.entries()) {
    const map = window.laterAtlasAt(year);
    assert.equal(map.from, year);
    assert.equal(map.to, (catalog[i+1] || 1645)-1);
    assert.ok(searchable.has(year));
  }
  for (let year = 421; year <= history.lastYear; year++) {
    const frame = history.atYear(year);
    assert.equal(frame.year, year);
    assert.ok(frame.boundaryFrom <= year && year <= frame.boundaryTo);
    assert.ok(frame.regions.length && frame.places.length, String(year));
    assert.match(frame.boundarySourceUrl, /^https:/);
    assert.equal(frame.boundaryLicense, 'GPL-3.0');
    assert.ok(history.eras.some(era => era.id === frame.era && era.group));
    for (const place of frame.places) {
      assert.ok(place.from <= year && year <= place.to);
      assert.ok(place.name && place.modern && place.sourceUrl);
    }
  }
  for (const invalid of [420,1645,1643.5]) assert.equal(window.laterAtlasAt(invalid), null);
});

test('Ming prefectural names change at their seats independently of the polity boundary', () => {
  function names(year, city) {
    return history.atYear(year).places.filter(p=>p.modern.includes(city)).map(p=>p.name);
  }
  assert.deepEqual(names(1371,'长沙'), ['潭州府']);
  assert.deepEqual(names(1372,'长沙'), ['长沙府']);
  assert.deepEqual(names(1380,'宁波'), ['明州府']);
  assert.deepEqual(names(1381,'宁波'), ['宁波府']);
  assert.deepEqual(names(1643,'四川成都'), ['成都府']);
  assert.deepEqual(names(1644,'四川成都'), ['西京']);
});
