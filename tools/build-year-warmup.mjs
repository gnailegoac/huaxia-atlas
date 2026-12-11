import {readFileSync} from 'node:fs';
import path from 'node:path';

const prefix='window.BOUNDARY_BUCKETS.add(';
const maxBatchBytes=224*1024;

// Foreground years keep their small, independently downloadable scripts. During
// a long visit, adjacent slices can instead share one transfer of identical rings.
export function buildYearWarmupPlan(dir,{ranges,modernPlaces},writeBatch) {
  const filesFor=range=>range[1]>=1645 ? [...range[2],modernPlaces] : range[2];
  // Keep the first long jump directly reusable even while its transfers are in flight.
  const first=ranges.find(([from,to])=>from<=1991 && 1991<=to);
  const earlyFiles=first ? filesFor(first) : [];
  const ringFiles=new Set(ranges.flatMap(range=>range[2]).filter(file=>file.startsWith('rings-')));
  for(const file of earlyFiles)ringFiles.delete(file);

  const batches=new Map(), byName=new Map();
  let rows=new Map(), files=[], bytes=0;
  function flush() {
    if(!files.length)return;
    if(files.length>1){
      const source=prefix+JSON.stringify([...rows])+');\n';
      const name=writeBatch(source);
      const batch=byName.get(name)||[name,[]];
      batch[1].push(...files);
      byName.set(name,batch);
      for(const file of files)batches.set(file,batch);
    }
    rows=new Map();files=[];bytes=0;
  }
  for(const file of ringFiles){
    const source=readFileSync(path.join(dir,file),'utf8').trimEnd();
    if(!source.startsWith(prefix) || !source.endsWith(');'))throw Error('Invalid ring script: '+file);
    const entries=JSON.parse(source.slice(prefix.length,-2));
    const sizes=entries.map(entry=>Buffer.byteLength(JSON.stringify(entry))+1);
    const extra=entries.reduce((n,[id],i)=>n+(rows.has(id)?0:sizes[i]),0);
    if(bytes+extra>maxBatchBytes)flush();
    for(const [i,[id,ring]] of entries.entries()){
      if(rows.has(id))continue;
      rows.set(id,ring);bytes+=sizes[i];
    }
    files.push(file);
  }
  flush();

  // Visit separated parts of the timeline first, then fill the gaps. Announce a
  // batch's original scripts only when *all* their rows are in that one batch.
  // A skipped or failed batch therefore cannot make an incomplete year ready.
  const plan=[], seen=new Set();
  function include(files){
    for(const file of files){
      const item=batches.get(file)||[file,[]];
      if(!seen.has(item[0])){
        seen.add(item[0]);plan.push(item);
      }
    }
  }
  include(earlyFiles);
  const spans=[[0,ranges.length-1]];
  for(let i=0;i<spans.length;i++){
    const [left,right]=spans[i];
    if(left>right)continue;
    const middle=Math.floor((left+right)/2);
    include(filesFor(ranges[middle]));
    if(left<middle)spans.push([left,middle-1]);
    if(middle<right)spans.push([middle+1,right]);
  }
  return plan;
}
