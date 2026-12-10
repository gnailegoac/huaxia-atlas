const assert=require('node:assert/strict');
const test=require('node:test');
const {loadAtlas}=require('../tools/atlas-year-states.cjs');
const atlas=loadAtlas();

function facts(year,polity) {
  const frame=atlas.GLOBE_HISTORY.atYear(year);
  const region=frame.regions.find(r=>(r.world?r.originalName:r.name)===polity);
  assert.ok(region,polity+' '+year);
  return atlas.polityInfoAt(frame,region);
}

test('a December snapshot distinguishes courts, co-rulers and political succession',()=>{
  assert.equal(facts(250,'Roman Empire').ruler,'德基乌斯');
  assert.ok(facts(199,'Roman Empire').rulerRows.some(r=>r.name==='卡拉卡拉'&&r.kind==='共治皇帝'));
  const franks=facts(634,'Kingdom of the Franks').rulerRows;
  assert.ok(franks.some(r=>r.name==='达戈贝尔特一世'));
  assert.ok(franks.some(r=>r.name==='西吉贝尔特三世'&&r.scope.includes('奥斯特拉西亚')));
  assert.equal(facts(1417,'朝鲜').ruler,'太宗李芳远');
  assert.equal(facts(1418,'朝鲜').ruler,'世宗李祹');
  assert.equal(facts(1644,'朝鲜').ruler,'仁祖李倧');
  assert.equal(facts(680,'Silla').ruler,'文武王');
  assert.equal(facts(682,'Unified Silla').ruler,'神文王');
  assert.equal(facts(-500,'Achaemenid Empire').ruler,'大流士一世');
  assert.equal(facts(-680,'Kingdom of Kush').ruler,'塔哈尔卡');
  assert.equal(facts(-710,'Elam').ruler,'舒特鲁克·纳洪特二世');
});

test('vacant offices, republics, multi-polity maps and unrecorded rulers remain distinguishable',()=>{
  for(const [year,polity,reason] of [[-100,'Roman Republic','republic'],[1269,'Papal States','vacant'],
    [7,'西汉','regency'],[-424,'Achaemenid Empire','uncertain'],[683,'唐','vacant'],
    [935,'Unified Silla','ended'],[1545,'Mughal Empire','interrupted'],
    [-3400,'Sumerian City-States','grouped']]){
    const info=facts(year,polity);
    assert.equal(info.rulerCoverage,reason);
    assert.ok(info.rulerStatus);
    assert.equal(info.ruler,undefined);
  }
  const unrecorded=atlas.datedRulerFacts({world:true,originalName:'Uncatalogued polity'},100);
  assert.equal(unrecorded.rulerCoverage,'unrecorded');
  assert.equal(unrecorded.ruler,undefined);
});

test('all supplemental reigns have an explicit polity, Chinese name, bounded tenure and source',()=>{
  for(const rows of [atlas.ANCIENT_RULERS,atlas.KOREAN_RULERS,atlas.REGIONAL_RULER_RECORDS,
    atlas.MESOPOTAMIAN_RULERS,atlas.WORLD_RULER_RECORDS,atlas.CURATED_WORLD_RULERS]){
    assert.ok(rows.length);
    for(const row of rows){
      assert.ok(row.polity&&row.kind&&row.source,row.name);
      assert.ok(Number.isInteger(row.from)&&Number.isInteger(row.to)&&row.from&&row.to&&row.from<=row.to,row.name);
      assert.match(row.name,/\p{Script=Han}/u);
      assert.match(row.sourceUrl,/^https:\/\//);
    }
  }
});
