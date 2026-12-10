// Build from the checked-in extract of dated, revision-pinned Wikidata P39 claims (CC0).
// Offices were found through P1906/P1001 and reviewed against the boundary
// entity. Additional offices were matched individually. The from/to bounds
// limit a title shared across periods or successor states (e.g. Nicaea).
// The roster includes untranslated people so they can block a competing claim.
// Names are Chinese display forms; some regnal numbers depend on the office.
// node tools/build_world_rulers.mjs
// node tools/build_world_rulers.mjs --verify [directory of cached Qid@revision.json]
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
async function table(file) {
  const [header,...lines] = (await readFile(path.join(root, 'tools', file), 'utf8')).trimEnd().split(/\r?\n/u);
  const keys=header.split('\t');
  return lines.map(line=>{
    const values=line.split('\t');
    if (values.length!==keys.length) throw Error('Malformed '+file+' row: '+line);
    return Object.fromEntries(keys.map((key,index)=>[key,values[index]]));
  });
}
const offices = await table('world-ruler-offices.tsv');
const claims = await table('world-ruler-statements.tsv');
const source = await readFile(path.join(root,'dist/globe/world-boundaries.js'),'utf8');
const entities = JSON.parse(source.split('const entities = ')[1].split(';')[0]);
const periods = JSON.parse(source.split('const periods = ')[1].split(';')[0]);

function groupBy(rows, key) {
  const groups=new Map();
  for(const row of rows) {
    const id=key(row);
    if(!groups.has(id))groups.set(id,[]);
    groups.get(id).push(row);
  }
  return groups;
}

function exactYear(statement, key) {
  const values = statement.qualifiers?.[key];
  if (values?.length!==1) return;
  const time=values[0].datavalue?.value;
  if (!time || time.precision<9 || time.before || time.after) return;
  return Number(/^[+-]\d+/u.exec(time.time)?.[0]);
}
function qualified(statement) {
  const uncertain = ['P1480','P5102','P2241','P2868','P518','P1310','P1319','P1326','P8554','P8555','P1393','P1706'];
  return !uncertain.some(key=>statement.qualifiers?.[key]?.length);
}
async function verifySources() {
  const cache = process.argv[3] || path.join(os.tmpdir(),'yushi-ruler-revisions');
  await mkdir(cache,{recursive:true});
  const byPin=groupBy(claims,c=>c.person+'@'+c.revision);
  const queue=[...byPin];
  async function worker() {
    while(queue.length) {
      const [pin,rows]=queue.pop(), {person,revision}=rows[0];
      const filename=path.join(cache,pin+'.json');
      let entity;
      try { entity=JSON.parse(await readFile(filename,'utf8')); }
      catch(err) {
        if(err.code!=='ENOENT') throw err;
        const url='https://www.wikidata.org/wiki/Special:EntityData/'+person+'.json?revision='+revision;
        const response=await fetch(url,{headers:{'User-Agent':'YushiAtlas/1.0 (+https://github.com/gnailegoac/yushi-atlas)'}});
        if(!response.ok)throw Error(response.status+' '+url);
        entity=(await response.json()).entities[person];
        if (String(entity?.lastrevid)!==revision) throw Error('Unavailable revision '+pin);
        await writeFile(filename,JSON.stringify(entity));
      }
      if(entity.id!==person || String(entity.lastrevid)!==revision ||
         !entity.claims.P31?.some(s=>s.rank!=='deprecated' && s.mainsnak.datavalue?.value.id==='Q5')) throw Error(pin);
      for(const row of rows) {
        if(!entity.claims.P39?.some(s=>s.rank!=='deprecated' && s.mainsnak.datavalue?.value.id===row.office &&
          exactYear(s,'P580')===Number(row.start) && exactYear(s,'P582')===Number(row.end) &&
          qualified(s)===(row.status==='dated'))) throw Error('Unmatched term '+pin+' '+row.office);
      }
    }
  }
  await Promise.all([worker(),worker(),worker()]);
}
if (process.argv[2]==='--verify') await verifySources();

const byOffice=groupBy(claims,r=>r.office);
for(const claim of claims) {
  if(!/^Q\d+$/u.test(claim.person)||!/^\d+$/u.test(claim.revision)||
    ![claim.start,claim.end].every(y=>/^-?[1-9]\d*$/u.test(y))||
    Number(claim.start)>Number(claim.end)||!['dated','uncertain'].includes(claim.status))throw Error(JSON.stringify(claim));
}
const output=[];
for(const [polity,roles] of groupBy(offices,o=>o.polity)){
  const yearRoles=new Map();
  for(const roleBounds of roles){
    const {realm,office,kind}=roleBounds;
    if(![roleBounds.from,roleBounds.to].every(y=>/^-?[1-9]\d*$/u.test(y))||
      Number(roleBounds.from)>Number(roleBounds.to)) throw Error('Invalid title interval for '+polity);
    const indices=new Set(entities.flatMap(([name,,id,flags],index)=>
      name===polity&&id===realm&&!flags?.groupedPolities?[index]:[]));
    if(!indices.size)throw Error('Unknown or grouped polity '+polity+' '+realm);
    const intervals=periods.filter(p=>indices.has(p[2]));
    for(const claim of byOffice.get(office)||[]){
      for(const [a,b] of intervals){
        // A ruler whose term ends in Y has left office by the end of Y.
        // Keep unnamed or uncertain contenders in the collision check.
        const from=Math.max(a,Number(claim.start),Number(roleBounds.from)),to=Math.min(b,Number(claim.end)-1,Number(roleBounds.to),1644);
        for(let year=from;year<=to;year++){
          if(!year)continue;
          if(!yearRoles.has(year)) yearRoles.set(year,new Map());
          const holders=yearRoles.get(year);
          if(!holders.has(claim.person)||claim.status==='dated') holders.set(claim.person,{claim,kind});
        }
      }
    }
  }
  let previous;
  for(const [year,holders] of [...yearRoles].sort(([a],[b])=>a-b)){
    if(holders.size!==1)continue;
    const {claim,kind}=holders.values().next().value;
    if(claim.status!=='dated'||claim.name==='-')continue;
    if(previous && previous.person===claim.person && previous.kind===kind && previous.to+1===year){
      previous.to=year;
    }else{
      previous={polity,from:year,to:year,name:claim.name,kind,person:claim.person,revision:claim.revision};
      output.push(previous);
    }
  }
}
const generated = '// Generated by tools/build_world_rulers.mjs. Personal office statements from Wikidata (CC0).\n' +
  'window.WORLD_RULER_RECORDS = [\n'+output.map(r=>'  '+JSON.stringify([r.polity,r.from,r.to,r.name,r.kind,r.revision])).join(',\n')+
  '\n].map(([polity,from,to,name,kind,revision])=>({polity,from,to,name,kind,\n'+
  '  source:"维基数据 · 个人任职记录",sourceUrl:"https://www.wikidata.org/wiki/Special:PermanentLink/"+revision+"#P39"}));\n';
await writeFile(path.join(root,'dist/globe/world-rulers-data.js'), generated);
console.log(output.length+' dated intervals, '+new Set(output.map(r=>r.person)).size+' people, '+
  new Set(output.map(r=>r.polity)).size+' mapped polity names.');
