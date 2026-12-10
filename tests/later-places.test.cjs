const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
for (const file of ['atlas-data', 'globe/annual-boundaries', 'globe/qin-boundaries',
  'globe/later-boundaries', 'globe/dated-corrections', 'globe/dated-places',
  'globe/later-places', 'globe/history', 'globe/korean-rulers', 'globe/ruler-facts',
  'globe/polity-info']) require('../dist/' + file + '.js');

function profile(year, name) {
  const frame = window.GLOBE_HISTORY.atYear(year);
  return window.polityInfoAt(frame, frame.regions.find(region => region.name === name));
}

test('the four courts at the end of 1644 each have their own capital, ruler and sources', () => {
  for (const [name,capital,ruler] of [
    ['清','北京','福临'], ['南明','南京','朱由崧'], ['大顺','长安府','李自成'], ['大西','西京','张献忠'],
  ]) {
    const info = profile(1644, name);
    assert.equal(info.capital, capital);
    assert.equal(info.ruler, ruler);
    assert.ok(info.summary && info.factsSourceUrl && info.capitalSourceUrl && info.rulerSourceUrl);
  }
  assert.equal(profile(1643, '明').ruler, '朱由检');
  assert.equal(profile(1644, '明'), null);
});

test('Ming year-end rulers follow the accession and restoration, including a change of era the following year', () => {
  for (const [year,ruler] of [
    [1397,'朱元璋'], [1398,'朱允炆'], [1423,'朱棣'], [1424,'朱高炽'], [1425,'朱瞻基'],
    [1448,'朱祁镇'], [1449,'朱祁钰'], [1457,'朱祁镇'], [1566,'朱厚熜'], [1567,'朱载垕'],
    [1572,'朱翊钧'], [1620,'朱由校'], [1627,'朱由检'],
  ]) assert.equal(profile(year,'明').ruler, ruler, String(year));
});

test('dated capitals distinguish repeated names and an itinerant Southern Song court', () => {
  for (const [year,name,capital] of [
    [589,'隋','大兴'], [690,'武周','神都'], [917,'大越（刘氏）','兴王府'], [918,'南汉','兴王府'],
    [938,'后晋','东京开封府'], [960,'北宋','东京开封府'], [1127,'南宋','扬州'],
    [1138,'南宋','临安府'], [1271,'元','中都'], [1272,'元','大都'],
  ]) assert.equal(profile(year,name).capital, capital, String(year));
  const mobileCourt = window.laterPolityFactsAt(window.GLOBE_HISTORY.atYear(1278), '南宋');
  assert.equal(mobileCourt.capital, '崖山');
  assert.equal(profile(1127,'南宋').capitalKind, '行在');
  assert.equal(profile(619,'郑（王世充）').capital, '洛阳');
  assert.equal(profile(1644,'朝鲜').ruler, '仁祖李倧');
});

test('a change of jurisdiction or occupation can change a city label independently of its outline', () => {
  function point(year, modern) {
    return window.GLOBE_HISTORY.atYear(year).places.find(place => place.modern === modern);
  }
  assert.equal(point(741,'福建泉州').name, '泉州');
  assert.equal(point(742,'福建泉州').name, '清源郡');
  assert.equal(point(758,'福建泉州').name, '泉州');
  assert.equal(point(756,'陕西西安').kind, '燕军占领');
  assert.equal(point(757,'陕西西安').capitalOf, '唐');
  assert.equal(point(1127,'河南开封').kind, '南宋留守驻地');
});
