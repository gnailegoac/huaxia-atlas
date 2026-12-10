const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
require('../dist/globe/world-boundaries.js');
const at = window.worldRegionsAt;

function inside(ring, x, y) {
  let hit = false;
  for (let i=0, j=ring.length-1; i<ring.length; j=i++) {
    const [ax,ay]=ring[j], [bx,by]=ring[i];
    if ((ay>y)!==(by>y) && x < ax+(bx-ax)*(y-ay)/(by-ay)) hit=!hit;
  }
  return hit;
}

function owners(year, x, y) {
  return at(year).filter(r=>{
    const g=r.geometry;
    const parts=g.type==='Polygon'?[g.coordinates]:g.coordinates;
    return parts.some(([ext,...holes])=>inside(ext,x,y) && !holes.some(h=>inside(h,x,y)));
  }).map(r=>r.originalName);
}

test('world intervals preserve the annual range, stable identities and source attribution', () => {
  assert.deepEqual(at(-3401),[]);
  assert.deepEqual(at(0),[]);
  assert.deepEqual(at(1.5),[]);
  assert.deepEqual(at(1645),[]);
  for (const y of at.changeYears) {
    const rs=at(y);
    assert.ok(y && y<=1644 && y>=-3400);
    assert.equal(new Set(rs.map(r=>r.id)).size,rs.length,'Duplicate polity in '+y);
    for (const r of rs) {
      assert.ok(r.from<=y && y<=r.to && r.world && r.areaKm2>=0);
      assert.ok(r.name && r.sourceUrl.startsWith('https://') && r.licenseUrl);
      assert.match(r.name,/^[\p{Script=Han}\p{P}\p{N}\s]+$/u,r.originalName);
    }
  }
  assert.strictEqual(at(1639).find(r=>r.originalName==='Mughal Empire')?.geometry,
                     at(1639).find(r=>r.originalName==='Mughal Empire')?.geometry);
});

test('European polity labels keep the source identity and name the historical territory',()=>{
  for(const [year,sourceName,chineseName] of [
    [-100,'Kingdom of Numidia','努米底亚王国'],[750,'Dabuyid Dynasty','达布亚王朝'],
    [1300,'Kingdom of Sweden','瑞典王国'],[1500,'Livonian Conference','利沃尼亚邦联'],
    [1600,'Don Cossacks','顿河哥萨克'],
  ]){
    assert.equal(at(year).find(r=>r.originalName===sourceName)?.name,chineseName);
    assert.equal(at.labelFor(sourceName),chineseName);
  }
});

test('dated polygons cover regional examples around the world', () => {
  for (const [y,x,lat,polity] of [
    [-3400,45.64,31.32,'Sumerian City-States'], [-1500,32.65,25.71,'New Kingdom of Egypt'],
    [-27,12.49,41.89,'Roman Empire'], [250,-.09,51.51,'Roman Empire'],
    [1491,-71.98,-13.52,'Inca Empire'], [1520,-99.13,19.43,'Aztec Triple Alliance'],
    [1521,-99.13,19.43,'Spanish Empire'], [1644,14.25,-6.27,'Kingdom of Kongo'],
    [1644,77.22,28.65,'Mughal Empire'], [1644,139.75,35.69,'Tokugawa Shogunate'],
    [1400,158.20,6.87,'Saudeleur Dynasty'], [1500,-175.1167,-21.1833,'Tuʻi Tonga'],
  ]) {
    assert.ok(owners(y,x,lat).includes(polity),y+' '+polity);
  }
  assert.deepEqual(owners(1644,116.39,39.90),[]); // reserved to the regional Qing polygon
  assert.deepEqual(owners(1644,118.80,32.05),[]); // reserved to the Southern Ming
  for (const [y,x,lat,id] of [[589,105.85,21.03,'Early Lý Dynasty'],[1271,85.31,27.71,'Kathmandu']]) {
    assert.ok(owners(y,x,lat).includes(id));
    const core=at(y).find(r=>r.originalName===id);
    assert.ok(core.overlayLocal && core.chronologySourceUrl);
  }
});

test('year-end handovers do not retain deposed polities from a broader source interval', () => {
  assert.ok(!owners(-331,31.25,30.04).includes('Ptolemaic Kingdom'));
  assert.ok(!owners(-30,31.25,30.04).includes('Ptolemaic Kingdom'));
  assert.ok(!owners(750,36.31,33.51).includes('Umayyad Caliphate'));
  assert.ok(!owners(969,31.25,30.04).includes('Abbasid Caliphate'));
  assert.ok(!owners(1258,44.39,33.34).includes('Abbasid Caliphate'));
  assert.ok(!owners(1533,-71.98,-13.52).includes('Inca Empire'));
  assert.ok(!at(1200).some(r=>r.originalName==='Kimek-Kipchak confederation'));
  assert.ok(!at(1600).some(r=>r.originalName==='Tokugawa Shogunate'));
  const unification=at(1250).find(r=>r.originalName==='Mongol Empire');
  assert.equal(unification.localName,'大蒙古国');
  assert.equal(at(1271).find(r=>r.originalName==='Mongol Empire').localName,undefined);
});

test('lazy geographic outlines preserve holes, rings and the antimeridian seam', () => {
  const seen=new Set();
  for (const y of at.changeYears) for (const r of at(y)) {
    const g=r.geometry;
    if (seen.has(g)) continue;
    seen.add(g);
    const parts=g.type==='Polygon'?[g.coordinates]:g.coordinates;
    for (const part of parts) for (const ring of part) {
      assert.ok(ring.length>=4);
      assert.deepEqual(ring[0],ring.at(-1));
      for (let i=1;i<ring.length;i++) {
        const [x,lat]=ring[i];
        assert.ok(Math.abs(x)<=180 && Math.abs(lat)<=90);
        assert.ok(Math.abs(x-ring[i-1][0])<=180);
      }
    }
  }
  assert.ok(seen.size>5000);
});
