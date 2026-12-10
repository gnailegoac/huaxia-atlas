'use strict';
// node tools/audit-rulers.cjs [path/to/dist]
const {loadAtlas,yearStates} = require('./atlas-year-states.cjs');
const atlas = loadAtlas(process.argv[2]);
const totals = {named:0,unrecorded:0};
const byLayer = {
  regional: {territoryYears:0,named:0,unrecorded:0},
  world: {territoryYears:0,named:0,unrecorded:0},
};
const keys = new Set(), namedKeys = new Set(), byRegion = new Map();
let yearsWithTerritories=0, territoryYears=0;
for (const {from,to,frame} of yearStates(atlas)) {
  if (!frame.regions.length) continue;
  yearsWithTerritories+=to-from+1;
  // The ruler lookup depends on the selected political entity and year.
  // Skip the unrelated geometric search for settlements and capital map pins.
  const snapshot={...frame,places:[]};
  for (const region of frame.regions) {
    const key=region.world?region.id:'local:'+region.name;
    const layer=byLayer[region.world?'world':'regional'];
    keys.add(key);
    if (!byRegion.has(key)) byRegion.set(key,{key,name:region.name,years:0,named:0,unrecorded:0});
    const row=byRegion.get(key);
    for (let year=from;year<=to;year++) {
      snapshot.year=year;
      const facts=atlas.polityInfoAt(snapshot,region);
      const category=facts.ruler ? 'named' : facts.rulerCoverage||'unrecorded';
      totals[category]=(totals[category]||0)+1;
      layer.territoryYears++;
      if(category==='named'||category==='unrecorded') layer[category]++;
      territoryYears++;
      row.years++;
      if (category==='named') {
        if (!facts.rulerSourceUrl) throw new Error('Missing ruler source: '+key+' '+year);
        namedKeys.add(key);
        row.named++;
      }else if(category==='unrecorded') row.unrecorded++;
    }
  }
}
console.log(JSON.stringify({
  firstYear:atlas.GLOBE_HISTORY.firstYear,lastYear:atlas.GLOBE_HISTORY.lastYear,
  yearsWithTerritories,territoryYears,territoryKeys:keys.size,keysWithNamedRulers:namedKeys.size,
  territoryYearsByStatus:totals,byLayer,
  territoriesWithMostUnrecordedYears:[...byRegion.values()].filter(r=>r.unrecorded)
    .sort((a,b)=>b.unrecorded-a.unrecorded).slice(0,12),
},null,2));
