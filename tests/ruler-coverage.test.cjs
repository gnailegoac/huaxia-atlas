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

test('the Roman Republic lists both annual consuls and changes colleagues on adjacent years',()=>{
  const republic=facts(-104,'Roman Republic');
  assert.equal(republic.rulerCoverage,'republic');
  assert.equal(republic.ruler,undefined);
  const officers=republic.authorityRows;
  assert.deepEqual(officers.map(r=>r.name),['盖乌斯·马略','盖乌斯·弗拉维乌斯·芬布里亚']);
  assert.ok(officers.every(r=>r.annual && r.role==='执政官'));
  assert.match(officers[0].scope,/第二次/);
  assert.ok(facts(-105,'Roman Republic').authorityRows.every(r=>!officers.some(o=>o.name===r.name)));
  const next=facts(-103,'Roman Republic').authorityRows;
  assert.match(next.find(r=>r.name==='盖乌斯·马略').scope,/第三次/);
  assert.match(next.find(r=>r.name.includes('奥雷斯特斯')).scope,/去世/);
  assert.ok(!next.some(r=>r.name.includes('芬布里亚')));
  const triumvirs=facts(-43,'Roman Republic').authorityRows;
  assert.equal(triumvirs.filter(r=>r.role==='三人执政').length,3);
  assert.ok(triumvirs.some(r=>r.annual && r.role==='补任执政官'));
  assert.equal(facts(-27,'Roman Empire').authorityRows,undefined);
});

test('regents coexist with a monarch and vacancies can have multiple officeholders',()=>{
  const han=facts(-80,'西汉');
  assert.equal(han.ruler,'刘弗陵');
  assert.equal(han.authorityRows[0].name,'霍光');
  assert.equal(facts(7,'西汉').authorityRows[0].name,'王莽');
  const franks=facts(741,'Kingdom of the Franks');
  assert.equal(franks.rulerCoverage,'vacant');
  assert.deepEqual(franks.authorityRows.map(r=>r.name),['卡洛曼','丕平三世']);
  assert.equal(facts(743,'Kingdom of the Franks').ruler,'希尔德里克三世');
  const mongols=facts(1249,'大蒙古国');
  assert.equal(mongols.rulerCoverage,'vacant');
  assert.equal(mongols.authorityRows[0].name,'海迷失皇后');
  const palmyra=facts(269,'Palmyrene Empire');
  assert.equal(palmyra.ruler,'瓦巴拉图斯');
  assert.equal(palmyra.authorityRows[0].name,'芝诺比娅');
  assert.ok(!facts(270,'Roman Empire').authorityRows?.some(r=>r.name==='芝诺比娅'));
});

test('attested officers carry dated polity-specific sources and distinct roles',()=>{
  const seen=new Set();
  for (const rows of [atlas.CHINA_AUTHORITY,atlas.WEST_AUTHORITY,atlas.ASIA_AUTHORITY,
    atlas.WORLD_AUTHORITY,atlas.VENICE_AUTHORITY,atlas.ROMAN_MAGISTRATES]) {
    assert.ok(rows.length);
    for (const r of rows) {
      assert.ok(['local','world'].includes(r.area) && r.polity && r.role && r.source);
      assert.ok(Number.isInteger(r.from) && Number.isInteger(r.to) && r.from && r.to && r.from<=r.to);
      assert.match(r.name,/\p{Script=Han}/u);
      assert.match(r.sourceUrl,/^https:\/\//);
      if (r.annual) assert.equal(r.from,r.to);
      const key=[r.area,r.polity,r.from,r.to,r.name,r.role].join('|');
      assert.ok(!seen.has(key),key);
      seen.add(key);
    }
  }
});

test('contested years show the republic without assigning an annual consul, and Venice keeps its vacancies',()=>{
  const contested=new Set([-375,-374,-373,-372,-371,-333,-324,-309,-301]);
  for(let year=-500;year<=-28;year++){
    const info=facts(year,'Roman Republic');
    if (contested.has(year)) {
      assert.equal(info.rulerStatus,'共和政体');
      assert.ok(!info.authorityRows?.some(r=>r.annual));
    } else assert.ok(info.authorityRows.some(r=>r.annual),String(year));
  }
  assert.equal(facts(1204,'Republic of Venice').authorityRows[0].name,'恩里科·丹多洛');
  const deputy=facts(1538,'Republic of Venice').authorityRows[0];
  assert.deepEqual([deputy.name,deputy.role],['彼得罗·兰多','代理总督']);
  assert.equal(facts(1539,'Republic of Venice').authorityRows[0].role,'总督');
});
