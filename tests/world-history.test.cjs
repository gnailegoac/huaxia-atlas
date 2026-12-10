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

test('the same scale and spacing rules govern settlements on every continent',()=>{
  const {placeLabelLevels,showsPlace}=window.WORLD_NAVIGATION;
  const city={lon:2,lat:48,rank:1,world:true,major:true};
  const village=lon=>({lon,lat:48,rank:4,world:true,zone:'europe'});
  const nearby=village(2.3), distant=village(6), adjacent=village(6.1);
  const overseas={...village(130),zone:'asia'};
  const levels=placeLabelLevels([city,nearby,distant,adjacent,overseas]);
  assert.equal(levels.size,4);
  assert.ok(!levels.has(city) && levels.get(overseas).detail);
  assert.ok(levels.get(adjacent).spacing>levels.get(nearby).spacing);
  assert.ok(levels.get(nearby).spacing>levels.get(distant).spacing);
  for (const place of [nearby,overseas]) {
    assert.ok(!showsPlace(place,levels,4.205,1900,false));
    assert.ok(showsPlace(place,levels,4.205,1900,false,true));
  }
  assert.ok(showsPlace(city,levels,1,350,true));
  assert.ok(showsPlace(overseas,levels,12,4800,false));
});

test('regional seats survive a crowded group of prefectures while sparse sites remain visible',()=>{
  const {placeLabelLevels,showsPlace}=window.WORLD_NAVIGATION;
  const seat={kind:'都城',lon:120,lat:31};
  const towns=[120.1,120.2,120.3,120.4,120.5,120.6,135].map(lon=>({kind:'治所',lat:31,lon}));
  const levels=placeLabelLevels([seat,...towns]);
  const visible=towns.filter(p=>showsPlace(p,levels,2.9,1200,false));
  assert.equal(visible.length,1);
  assert.ok(visible.includes(towns.at(-1)));
  assert.ok(showsPlace(seat,levels,2.9,1200,false));
  assert.ok(showsPlace(towns[0],levels,2.9,1200,false,true));
});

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

function capitalProfile(year,originalName){
  const frame=atYear(year);
  const region=frame.regions.find(r=>r.originalName===originalName);
  assert.ok(region,originalName+' in '+year);
  return {frame,info:window.polityInfoAt(frame,region)};
}

test('capital information and selectable map points use the same polity and year',()=>{
  for(const [year,polity,city] of [
    [250,'Sasanian Empire','泰西封'],[750,'Uyghur Khaganate','斡耳朵八里'],
    [1260,'Mamluk Dynasty','德里'],[1260,'Mamluk Sultanate','开罗'],
    [1503,'Lodi Dynasty','德里'],[1504,'Lodi Dynasty','阿格拉'],
    [1628,'Mughal Empire','阿格拉'],[1644,'Mughal Empire','阿克巴拉巴德'],
    [1644,'New Sweden','新哥德堡'],
  ]){
    const {frame,info}=capitalProfile(year,polity);
    assert.equal(info.capital,city);
    assert.ok(info.capitalSourceUrl?.startsWith('https://'));
    const [point]=info.capitalPoints;
    assert.ok(frame.places.includes(point));
    assert.equal(frame.places.filter(p=>p.name===city&&p.lon===point.lon&&p.lat===point.lat).length,1);
    assert.ok(!info.places.includes(city));
  }
});

test('occupation, mobile courts and grouped territories do not acquire a nearby city',()=>{
  const occupied=capitalProfile(1629,'New France');
  assert.ok(occupied.frame.places.some(p=>p.name==='魁北克'));
  assert.equal(occupied.info.capital,undefined);
  assert.equal(capitalProfile(1632,'New France').info.capital,'魁北克');
  assert.match(capitalProfile(1000,'Holy Roman Empire').info.capitalStatus,/无固定都城/);
  const group=capitalProfile(250,'Mayan City-States').info;
  assert.match(group.capitalStatus,/多个政权/);
  assert.equal(group.capital,undefined);
  // The city chronology can start before a corresponding polygon is available.
  const early=atYear(1370);
  assert.ok(!early.regions.some(r=>r.originalName==='Timurid Empire'));
  assert.ok(early.places.some(p=>p.name==='撒马尔罕'&&p.capitalPolities?.includes('Timurid Empire')));
});

test('the Frankish court and Mettis have independent dates and one point per city',()=>{
  const polity='Kingdom of the Franks';
  for(const year of [629,633,638]){
    const {frame,info}=capitalProfile(year,polity);
    assert.equal(info.capital,'巴黎');
    assert.equal(info.capitalKind,'王廷驻地');
    assert.equal(frame.places.filter(p=>p.name==='巴黎').length,1);
    const points=frame.places.filter(p=>p.lon===6.1742 && p.lat===49.1181);
    assert.equal(points.length,1);
    assert.equal(points[0].name,'梅蒂斯');
    assert.ok(points[0].major && points[0].aliases.includes('Divo Durimedio Matricorum'));
    assert.ok(points[0].aliases.includes('Metz') && points[0].aliases.includes('梅斯'));
  }
  for(const y of [628,639]){
    const paris=atYear(y).places.filter(p=>p.name==='巴黎');
    assert.equal(paris.length,1);
    assert.ok(!paris[0].capitalPolities?.includes(polity));
  }
  const metzAt=y=>atYear(y).places.filter(p=>p.lon===6.1742 && p.lat===49.1181).map(p=>p.name);
  assert.deepEqual(metzAt(250),['迪沃杜隆']);
  assert.deepEqual(metzAt(510),['梅迪奥马特里基人的迪沃杜鲁姆']);
  assert.deepEqual(metzAt(511),['梅蒂斯']);
  assert.deepEqual(metzAt(925),['梅蒂斯']);
});

test('two jurisdictions can share a map point and keep their own court attribution',()=>{
  const kingdom=capitalProfile(1644,'Kingdom of Spain');
  const empire=kingdom.frame.regions.find(r=>r.originalName==='Spanish Empire');
  const overseas=window.polityInfoAt(kingdom.frame,empire);
  assert.equal(kingdom.info.capital,'马德里');
  assert.equal(overseas.capital,kingdom.info.capital);
  assert.equal(overseas.capitalPoints[0],kingdom.info.capitalPoints[0]);
  const england=capitalProfile(1644,'Kingdom of England').info;
  assert.ok(england.seats.some(s=>s.name==='牛津'&&s.kind.includes('王廷')));
  assert.ok(england.seats.some(s=>s.kind.includes('议会')));
  assert.equal(new Set(england.capitalPoints).size,2);
});
