// node tools/audit-place-density.cjs [--dist path] [--short-side 720]
//   [--zooms 0.76,1,2.9,4.205,6.09725,8.8410125,12.819468125,15] [--rows per-territory.jsonl]
// node tools/audit-place-density.cjs --compare-dist old/dist --short-sides 942,720,390
// Counts records eligible for a text label anywhere inside each territory.
// Projection, occlusion and text collision placement are checked separately in a browser.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {parseArgs} = require('node:util');
const {loadAtlas, yearStates} = require('./atlas-year-states.cjs');

function makeSiteIndex(atlas) {
  const known = [...atlas.worldPlacesAt.all, ...atlas.ATLAS_DATED_PLACES,
    ...atlas.ATLAS.frames.flatMap(frame => frame.places)];
  const sites = [], ids = new Map();
  const key = p => p.lon + ',' + p.lat;
  for (const p of known) {
    if (!ids.has(key(p))) {
      ids.set(key(p),sites.length);
      sites.push([p.lon,p.lat]);
    }
  }
  const rings = new WeakMap(), parts = new WeakMap(), shapes = new WeakMap();
  function sitesInRing(ring) {
    if (rings.has(ring)) return rings.get(ring);
    // The global source splits shapes at the date line. Unwrap any remaining
    // crossing before comparing with place longitudes in the same longitude band.
    let west=Infinity, east=-Infinity, south=Infinity, north=-Infinity;
    const points=[];
    for (const [lon,lat] of ring) {
      const previous = points.at(-1)?.[0] ?? lon;
      const x = lon + 360*Math.round((previous-lon)/360);
      points.push([x,lat]);
      west=Math.min(west,x); east=Math.max(east,x);
      south=Math.min(south,lat); north=Math.max(north,lat);
    }
    const inside = new Set(), edge = new Set();
    for (let id=0; id<sites.length; id++) {
      const [lon,y] = sites[id];
      if (y<south || y>north) continue;
      const x=lon+360*Math.round(((west+east)/2-lon)/360);
      if (x<west || x>east) continue;
      let hit=false, onEdge=false;
      for (let i=0,j=points.length-1; i<points.length; j=i++) {
        const [ax,ay]=points[j], [bx,by]=points[i];
        if (x>=Math.min(ax,bx) && x<=Math.max(ax,bx) && y>=Math.min(ay,by) && y<=Math.max(ay,by)
            && Math.abs((x-ax)*(by-ay)-(y-ay)*(bx-ax))<1e-10) {onEdge=true; break;}
        if ((ay>y)!==(by>y) && x<ax+(bx-ax)*(y-ay)/(by-ay)) hit=!hit;
      }
      if (onEdge) edge.add(id);
      if (onEdge || hit) inside.add(id);
    }
    const result={inside,edge};
    rings.set(ring,result);
    return result;
  }
  function sitesInPart(polygon) {
    if (!parts.has(polygon)) {
      const [outer,...holes] = polygon;
      const ids = new Set(sitesInRing(outer).inside);
      for (const hole of holes) {
        const {inside,edge}=sitesInRing(hole);
        for (const id of inside) if (!edge.has(id)) ids.delete(id);
      }
      parts.set(polygon,ids);
    }
    return parts.get(polygon);
  }
  function sitesIn(region) {
    const geometry=region.geometry;
    if (!geometry && region.ring) return sitesInRing(region.ring).inside;
    if (!geometry) throw new Error('Missing geometry for '+region.name);
    if (!shapes.has(geometry)) {
      const polygons=geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates;
      const covered=new Set();
      for (const polygon of polygons) for (const id of sitesInPart(polygon)) covered.add(id);
      shapes.set(geometry,covered);
    }
    return shapes.get(geometry);
  }
  function idOf(p) {
    const id=ids.get(key(p));
    if (id===undefined) throw new Error('Unindexed site '+key(p)+' '+p.name);
    return id;
  }
  return {idOf,sitesIn};
}

// For comparison only, reproduce the screen-independent parts of the ade6391
// layout. Current builds execute the production placeLabelLevels/showsPlace pair.
function gateForFrame(nav,frame) {
  const current=typeof nav.showsPlace==='function';
  const levels=current?nav.placeLabelLevels(frame.places):nav.settlementSpacing(frame.places);
  return (place,zoom,radius) => {
    const overview=frame.regions.length>8 && zoom<1.7;
    const capital=current?nav.isSeat(place):Boolean(place.capitalOf || /都|京师|行在/.test(place.kind));
    if (current) {
      if (!nav.showsPlace(place,levels,zoom,radius,overview)) return false;
    } else {
      if (/战场|事件地点/.test(place.kind||'') || zoom<(place.minZoom||0)) return false;
      const spacing=levels.get(place);
      if (spacing!==undefined && (zoom<4.8 || spacing*radius<145)) return false;
      if (overview && !capital && !place.major) return false;
    }
    return zoom>=1.7 || !frame.regions.length || place.world && (overview?capital:capital||place.major||place.rank===1);
  };
}

function audit(atlas,{zooms,shortSide,rowsFile}) {
  const index=makeSiteIndex(atlas), scales=['raw',...zooms.map(String)];
  const radii=zooms.map(z=>shortSide*0.465*z);
  const hist=scales.map(()=>new Map()), peaks=scales.map(()=>new Map());
  const totals={years:0,states:0,yearsWithTerritories:0,territoryStates:0,territoryYears:0,overlappingPlaceYears:0};
  const ids=new Set(), localNames=new Set(), worldIds=new Set();
  const output=rowsFile?fs.openSync(rowsFile,'w'):undefined;
  try {
    for (const {from,to,frame} of yearStates(atlas)) {
      const years=to-from+1;
      totals.years+=years; totals.states++;
      totals.territoryStates+=frame.regions.length;
      totals.territoryYears+=frame.regions.length*years;
      if (!frame.regions.length) continue;
      totals.yearsWithTerritories+=years;
      const gate=gateForFrame(atlas.WORLD_NAVIGATION,frame);
      const atSite=new Map();
      for (const p of frame.places) {
        if (/战场|事件地点/.test(p.kind||'')) continue;
        const id=index.idOf(p);
        if (!atSite.has(id)) atSite.set(id,new Uint16Array(scales.length));
        const counts=atSite.get(id);
        counts[0]++;
        for (let z=0; z<zooms.length; z++) if (gate(p,zooms[z],radii[z])) counts[z+1]++;
      }
      const claimed=new Set(), lines=[];
      // drawRegionFills appends polygons in frame order and picking reads them
      // backwards. Count overlaps in each geometric outline and separately keep
      // the topmost one for each site. This is not historical ownership.
      const overlapping=new Set();
      for (let i=frame.regions.length-1; i>=0; i--) {
        const region=frame.regions[i], id=region.world?region.id:'local:'+region.name;
        ids.add(id);
        if (region.world) worldIds.add(id); else localNames.add(region.name);
        const inside=Array(scales.length).fill(0), topmost=Array(scales.length).fill(0);
        for (const site of index.sitesIn(region)) {
          const counts=atSite.get(site);
          if (!counts) continue;
          const onTop=!claimed.has(site);
          if (onTop) claimed.add(site); else overlapping.add(site);
          for (let j=0; j<scales.length; j++) {
            inside[j]+=counts[j];
            if (onTop) topmost[j]+=counts[j];
          }
        }
        for (let j=0; j<scales.length; j++) {
          const count=inside[j];
          hist[j].set(count,(hist[j].get(count)||0)+years);
          const prior=peaks[j].get(id);
          if (!prior || count>prior.count) peaks[j].set(id,{id,name:region.name,from,to,count});
          else if (count===prior.count && prior.to+1===from) prior.to=to;
        }
        if (output!==undefined) lines.push(JSON.stringify({from,to,id,name:region.name,inside,topmost}));
      }
      for (const site of overlapping) totals.overlappingPlaceYears+=years*atSite.get(site)[0];
      if (lines.length) fs.writeSync(output,lines.join('\n')+'\n');
    }
  } finally {if (output!==undefined) fs.closeSync(output);}
  return {firstYear:atlas.GLOBE_HISTORY.firstYear,lastYear:atlas.GLOBE_HISTORY.lastYear,
    shortSide,scales,mode:atlas.WORLD_NAVIGATION.showsPlace?'production':'ade6391',
    ...totals,territoryKeys:ids.size,worldKeys:worldIds.size,localMapNames:localNames.size,
    distribution:Object.fromEntries(scales.map((s,i)=>[s,{
      // Histogram frequencies are the number of territory-years, including zeros.
      histogram:Object.fromEntries([...hist[i]].sort(([a],[b])=>a-b)),
      peaks:[...peaks[i].values()].sort((a,b)=>b.count-a.count).slice(0,8),
    }]))};
}

function compare(beforePath,afterPath,shortSides,zooms) {
  function describe(dist) {
    const source=fs.readFileSync(path.join(dist,'globe/world-navigation.js'),'utf8').replace(/\r\n/g,'\n');
    return crypto.createHash('sha256').update(source).digest('hex');
  }
  const before=loadAtlas(beforePath), after=loadAtlas(afterPath);
  const report={
    definition:'Counts before projection, occlusion and text collisions, for the full geographic outline of each territory. A record in overlapping territories counts once in each. Only unselected labels are counted.',
    units:'Each histogram maps a number of eligible labels to the number of territory-years with that count. A local key is a map name. A global key is the stable ID in the displayed frame.',
    settings:{canvasShortSideCssPx:shortSides,zooms,radiusCssPx:'0.465 × canvas short side × zoom',selection:'none',
      placeLayer:'on',overview:'More than eight territories and zoom below 1.7',yearZero:false},
    navigationSha256:{before:describe(beforePath),after:describe(afterPath)},
    coverage:{},raw:{},viewports:[],
  };
  for (const shortSide of shortSides) {
    const base=audit(before,{zooms,shortSide}), current=audit(after,{zooms,shortSide});
    if (!report.viewports.length) {
      for (const [which,result] of Object.entries({before:base,after:current})) {
        const {mode,scales,shortSide,distribution,...coverage}=result;
        report.coverage[which]=coverage;
        report.raw[which]={histogram:distribution.raw.histogram,peak:distribution.raw.peaks[0]};
      }
    }
    report.viewports.push({shortSide,zooms:zooms.map(zoom=>{
      const a=base.distribution[zoom], b=current.distribution[zoom];
      return {zoom,histogramBefore:a.histogram,histogramAfter:b.histogram,
        peakBefore:a.peaks[0],peakAfter:b.peaks[0]};
    })});
  }
  return report;
}

if (require.main===module) {
  const {values}=parseArgs({options:{dist:{type:'string',default:path.resolve(__dirname,'../dist')},
    'compare-dist':{type:'string'},'short-sides':{type:'string'},'short-side':{type:'string',default:'720'},
    zooms:{type:'string',default:'0.76,1,2.9,4.205,6.09725,8.8410125,12.819468125,15'},rows:{type:'string'}}});
  const shortSides=(values['short-sides']||values['short-side']).split(',').map(Number);
  const zooms=values.zooms.split(',').map(Number);
  if (!shortSides.every(s=>Number.isFinite(s)&&s>0) || !zooms.every(z=>Number.isFinite(z)&&z>=.76&&z<=15)) {
    throw new Error('Expected a positive canvas short side and zoom values from 0.76 to 15.');
  }
  if (!values['compare-dist'] && shortSides.length!==1 || values['compare-dist'] && values.rows) {
    throw new Error('Use one canvas size for detailed rows or --compare-dist for a multi-size summary.');
  }
  const result=values['compare-dist'] ? compare(values['compare-dist'],values.dist,shortSides,zooms)
    : audit(loadAtlas(values.dist),{zooms,shortSide:shortSides[0],rowsFile:values.rows});
  console.log(JSON.stringify(result,null,2));
}
