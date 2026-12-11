(() => {
  'use strict';

  const atlas = window.ATLAS;
  const eras = atlas.eras.map(era => era.id === 'easternjin' ? {...era, end:419} : era);
  // These are navigation periods. Each political polygon is dated independently.
  eras.push(
    {id:'liusong', name:'南北朝 · 刘宋', start:420, end:478, group:'南北朝'},
    {id:'southernqi', name:'南北朝 · 南齐', start:479, end:501, group:'南北朝'},
    {id:'liang', name:'南北朝 · 梁', start:502, end:556, group:'南北朝'},
    {id:'chen', name:'南北朝 · 陈', start:557, end:580, group:'南北朝'},
    {id:'sui', name:'隋', start:581, end:617, group:'隋唐'},
    {id:'earlytang', name:'唐', start:618, end:689, group:'隋唐'},
    {id:'wuzhou', name:'武周', start:690, end:704, group:'隋唐'},
    {id:'tang', name:'唐', start:705, end:906, group:'隋唐'},
    {id:'fivedynasties', name:'五代十国', start:907, end:959, group:'五代十国'},
    {id:'northernsong', name:'北宋时期', start:960, end:1126, group:'宋辽金夏'},
    {id:'southernsong', name:'南宋时期', start:1127, end:1233, group:'宋辽金夏'},
    {id:'songmongol', name:'南宋与蒙古', start:1234, end:1270, group:'蒙元'},
    {id:'songyuan', name:'宋元之际', start:1271, end:1278, group:'蒙元'},
    {id:'yuan', name:'元', start:1279, end:1367, group:'蒙元'},
    {id:'ming', name:'明', start:1368, end:1643, group:'明'},
    {id:'mingqing', name:'明清之际', start:1644, end:1644, group:'明'},
    {id:'earlyqing', name:'清初', start:1645, end:1683, group:'清'},
    {id:'qing', name:'清', start:1684, end:1911, group:'清'},
    {id:'republic', name:'民国时期', start:1912, end:1948, group:'近现代'},
    {id:'contemporary', name:'当代', start:1949, end:2000, group:'近现代'}
  );
  const firstYear = eras[0].start, lastYear = eras.at(-1).end;
  const keyframes = new Map(atlas.frames.map(frame => [frame.year, frame]));
  const dataUrl = 'https://github.com/Seshat-Global-History-Databank/cliopatria';
  const paperUrl = 'https://doi.org/10.1038/s41597-025-04516-9';

  function placesAt(year, original) {
    const places = window.ATLAS_DATED_PLACES.filter(place => place.from <= year && year <= place.to);
    // Keep point-only observations on their attested dates. The old 420 sheet
    // describes the time before the abdication, not the end of the year.
    if (original && year !== 420) {
      for (const place of original.places) {
        if (['战场','事件地点'].includes(place.kind)) continue;
        if (!places.some(p => p.name === place.name && p.lon === place.lon && p.lat === place.lat)) {
          places.push({...place, source:original.source, sourceUrl:original.sourceUrl});
        }
      }
    }
    return places;
  }

  function boundariesAt(year, original) {
    if (year >= 1645) return {
      regions:[], coverageLabel:'疆域按各政权的图源年份显示',
      boundarySource:'Seshat · Cliopatria', boundarySourceUrl:dataUrl,
      boundaryLicense:'CC BY 4.0', boundaryLicenseUrl:'https://creativecommons.org/licenses/by/4.0/'
    };
    if (year === -260) {
      return {
        regions:original.regions, coverageLabel:'前260年专图 · 七雄概略范围', note:original.note,
        boundaryFrom:year, boundaryTo:year, source:original.source, sourceUrl:original.sourceUrl,
        boundarySource:'Philg88 · 战国前260年图（配准、矢量化与简化）',
        boundarySourceUrl:'https://commons.wikimedia.org/wiki/File:EN-WarringStatesAll260BCE.jpg',
        boundaryLicense:'CC BY-SA 3.0', boundaryLicenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'
      };
    }

    // The regional control atlas distinguishes warlords during the breakdown of
    // Han and has dated transfers during the Shu, Wei and Wu successions.
    const localControl = (year >= 189 && year <= 229) || (year >= 263 && year <= 279);
    const regional = localControl && window.annualControlAt(year);
    const map = regional || (year > 420 ? window.laterAtlasAt(year) : window.periodAtlasAt(year));
    if (map) {
      return {
        regions:map.regions, coverageLabel:map.coverageLabel,
        note:year===257 ? map.note+' 寿春城内由诸葛诞据守；城外围线缺考，另以城邑标注。' : map.note,
        boundarySource:map.source, boundarySourceUrl:map.sourceUrl,
        boundaryLicense:map.license || 'CC BY-SA 4.0', boundaryLicenseUrl:map.licenseUrl,
        additionalBoundarySources:map.additionalBoundarySources,
        boundaryFrom:map.from, boundaryTo:map.to,
        source:map.chronologySourceUrl ? '年末归属校核依据' : undefined, sourceUrl:map.chronologySourceUrl
      };
    }

    const regions = window.ANNUAL_BOUNDARIES.filter(region => region.from <= year && year <= region.to);
    const notes = window.ANNUAL_BOUNDARY_NOTES.filter(note => note.from <= year && year <= note.to);
    if (!regions.length) {
      return {
        regions, coverageLabel: year < -1600 ? '史前遗址' : '本年尚无疆域记录',
        source:notes.length ? '本期年代依据' : undefined, sourceUrl:notes[0]?.source,
        note: notes.map(n => n.text).join(' ') || '现有资料不能确定这一年当地的政治边界。空白区域不表示无人居住。'
      };
    }
    return {
      regions, coverageLabel:'疆域分期',
      note:['按图源标明的起止年逐政权取图。相邻年份可共用同一条边线。', ...notes.map(n=>n.text)].join(' '),
      boundarySource:'Seshat Cliopatria（筛选、年代校核与几何简化）', boundarySourceUrl:dataUrl,
      boundaryLicense:'CC BY 4.0', boundaryLicenseUrl:'https://creativecommons.org/licenses/by/4.0/',
      source:'Cliopatria 数据论文与时间精度', sourceUrl:paperUrl
    };
  }

  function regionFrameAt(year) {
    if (!Number.isInteger(year) || year === 0 || year < firstYear || year > lastYear) {
      throw new RangeError('Year outside the historical atlas');
    }
    const original = keyframes.get(year);
    const era = eras.find(item => item.start <= year && year <= item.end);
    let eraName = era.name;
    if (year === 23 || year === 24) eraName = '更始时期';
    else if (year >= 189 && year <= 219) eraName = '东汉末年';
    else if (year >= 266 && year < 280) eraName = '西晋与孙吴';
    else if (year === 316) eraName = '西晋末年';
    else if (year === 420) eraName = '刘宋初年';
    else if (year >= 581 && year < 589) eraName = '隋陈并立';
    else if (year >= 960 && year < 979) eraName = '北宋与十国';
    else if (year >= 1616 && year < 1636) eraName = '明与后金';
    else if (year >= 1636 && year < 1644) eraName = '明清并立';
    return {
      year, era:era.id, eraName, places:placesAt(year,original),
      ...boundariesAt(year,original)
    };
  }

  const changes = new Set([...keyframes.keys(), lastYear, ...eras.map(era=>era.start)]);
  for (const {from,to} of window.ANNUAL_BOUNDARIES) {
    changes.add(from);
    changes.add(to+1);
  }
  for (const date of window.periodAtlasAt.changeYears) changes.add(date);
  for (const date of window.laterAtlasAt.changeYears) changes.add(date);
  for (const date of window.annualControlAt.changeYears) changes.add(date);
  for (const point of window.ATLAS_DATED_PLACES) changes.add(point.from);
  // The regional index powers name searches across dates. Global treaties, city
  // records and shapefiles have independent ranges and are looked up on demand.
  const frames = [...changes].filter(y => y && y >= firstYear && y <= lastYear).sort((a,b)=>a-b).map(regionFrameAt);
  function atYear(year) {
    const frame = regionFrameAt(year);
    const global = year >= 1645 ? window.modernRegionsAt(year) : window.worldRegionsAt?.(year) || [];
    const local = frame.regions.slice();
    const outside = [], detailed = [];
    for (const region of global) {
      const i = region.localName ? local.findIndex(r => r.name === region.localName) : -1;
      if (i < 0) { (region.overlayLocal?detailed:outside).push(region); continue; }
      const original = local[i];
      const parts = g => g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
      local[i] = {...original, supplement:region,
        from:Math.max(original.from??frame.boundaryFrom??year,region.from),
        to:Math.min(original.to??frame.boundaryTo??year,region.to), geometry:{
        type:'MultiPolygon', coordinates:[...parts(original.geometry),...parts(region.geometry)]
      }};
    }
    const regions=[...outside,...local,...detailed];
    const places=frame.places.slice();
    const localOwners=new Set(local.map(r=>r.name));
    const worldOwners=new Set([...outside,...detailed].map(r=>r.originalName.replace(/^\((.*)\)$/,'$1')));
    for(const point of window.worldPlacesAt?.(year,global)||[]){
      // Regional and world gazetteers overlap in East Asia. Match the city
      // by name and site, then keep the record for the government on this map.
      const i=frame.places.findIndex(p=>Math.abs(p.lon-point.lon)<.09 && Math.abs(p.lat-point.lat)<.09
        && (p.name===point.name || point.aliases.includes(p.name)));
      if(i<0){places.push(point);continue;}
      if(point.capitalPolities?.some(n=>worldOwners.has(n))){
        if(places[i].world || places[i].capitalOf?.split('／').some(n=>localOwners.has(n)))places.push(point);
        else places[i]=point;
      }
    }
    return {...frame, regions,places,
      worldCount:global.length, localCount:local.length};
  }
  window.GLOBE_HISTORY = {eras, frames, atYear, firstYear, lastYear};
})();
