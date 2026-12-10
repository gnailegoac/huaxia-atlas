const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

global.window={};
// Use the deployed script order, including source data and the regional overlay.
const dist=path.join(__dirname,'../dist');
const document=fs.readFileSync(path.join(dist,'index.html'),'utf8');
for(const [,script] of document.matchAll(/<script defer src="\.\/([^"?]+)(?:\?[^"]*)?"><\/script>/g)){
  require(path.join(dist,script));
  if(script==='globe/polity-info.js')break;
}
const {atYear,lastYear}=window.GLOBE_HISTORY;

test('one date resolves the world and the original regional histories together',()=>{
  const frame=atYear(1644);
  assert.equal(lastYear,1644);
  assert.throws(()=>atYear(1645),RangeError);
  assert.throws(()=>atYear(0),RangeError);
  for(const name of ['清','南明','大顺','大西','奥斯曼帝国','莫卧儿帝国','法兰西王国','汤加酋邦']){
    assert.ok(frame.regions.some(r=>r.name===name),name);
  }
  const shun=frame.regions.find(r=>r.name==='大顺');
  assert.equal(window.polityInfoAt(frame,shun).ruler,'李自成');
  const ottoman=frame.regions.find(r=>r.originalName==='Ottoman Empire');
  const facts=window.polityInfoAt(frame,ottoman);
  assert.equal(facts.boundarySourceUrl,ottoman.sourceUrl);
  assert.equal(facts.boundaryFrom,ottoman.from);
  assert.ok(facts.boundaryFrom<=1644 && facts.boundaryTo>=1644);
});

test('early archaeology, overseas polities and dated cities reach the same globe',()=>{
  const first=atYear(-1700000);
  assert.equal(first.regions.length,0);
  assert.ok(first.places.some(p=>p.world&&p.zone==='africa'));
  const f=atYear(1500);
  const zones=new Set(f.places.filter(p=>p.world).map(p=>p.zone));
  assert.deepEqual(zones,new Set(['africa','asia','europe','north-america','south-america','oceania']));
  for(const name of ['特诺奇蒂特兰','库斯科']){
    const city=f.places.find(p=>p.name===name);
    assert.ok(city&&city.sourceUrl&&city.aliases.length);
    assert.ok(city.from<=1500&&city.to>=1500);
  }
  assert.ok(f.regions.some(r=>r.originalName==='Inca Empire'));
  assert.ok(f.regions.some(r=>r.originalName==='Aztec Triple Alliance'));
  assert.ok(!atYear(1521).regions.some(r=>r.originalName==='Aztec Triple Alliance'));
});

test('Pacific presets include both longitudes across the date line',()=>{
  const {nearArea}=window.WORLD_NAVIGATION;
  assert.ok(nearArea('oceania',158.22,6.85));
  assert.ok(nearArea('oceania',-175.04,-21.18));
  assert.ok(!nearArea('oceania',30,8));
});
