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
const authorityKeys = new Set();
const authority = {territoryYears:0,withAnnualOfficers:0,withConstitutionalOffices:0,withDeFactoAuthorities:0,
  withNamedRuler:0,withVacantThroneOrRegency:0};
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
      const officers=facts.authorityRows||[];
      if (officers.length) {
        authorityKeys.add(key);
        authority.territoryYears++;
        if (officers.some(r=>r.annual)) authority.withAnnualOfficers++;
        if (officers.some(r=>r.office)) authority.withConstitutionalOffices++;
        if (officers.some(r=>!r.annual&&!r.office)) authority.withDeFactoAuthorities++;
        if (facts.ruler) authority.withNamedRuler++;
        if (category==='vacant'||category==='regency') authority.withVacantThroneOrRegency++;
      }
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
  territoryYearsByStatus:totals,byLayer,authority:{territoryKeys:authorityKeys.size,...authority},
  territoriesWithMostUnrecordedYears:[...byRegion.values()].filter(r=>r.unrecorded)
    .sort((a,b)=>b.unrecorded-a.unrecorded).slice(0,12),
},null,2));
