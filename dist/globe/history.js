(() => {
  'use strict';

  const atlas = window.ATLAS;
  const firstYear = atlas.eras[0].start;
  const lastYear = atlas.eras[atlas.eras.length - 1].end;
  const eras = atlas.eras.map(era => era.id === 'easternjin' ? {...era, end:419} : era);
  eras.push({id:'liusong', name:'刘宋初年', start:420, end:420});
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
    const map = regional || window.periodAtlasAt(year);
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
        regions, coverageLabel: year < -1600 ? '考古年代约数 · 疆界无考' : '本年暂无可考疆界',
        source:notes.length ? '本期年代依据' : undefined, sourceUrl:notes[0]?.source,
        note: notes.map(n => n.text).join(' ') || '现有资料不能确定这一年当地的政治边界。空白区域不表示无人居住。'
      };
    }
    return {
      regions, coverageLabel:notes.length?'分期重建 · 部分疆界缺考':'分期重建 · 疆界概略',
      note:['按图源标明的起止年逐政权取图。相邻年份可共用同一条边线。', ...notes.map(n=>n.text)].join(' '),
      boundarySource:'Seshat Cliopatria（筛选、年代校核与几何简化）', boundarySourceUrl:dataUrl,
      boundaryLicense:'CC BY 4.0', boundaryLicenseUrl:'https://creativecommons.org/licenses/by/4.0/',
      source:'Cliopatria 数据论文与时间精度', sourceUrl:paperUrl
    };
  }

  function atYear(year) {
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
    return {
      year, era:era.id, eraName, places:placesAt(year,original),
      ...boundariesAt(year,original)
    };
  }

  const changes = new Set(keyframes.keys());
  for (const {from,to} of window.ANNUAL_BOUNDARIES) {
    changes.add(from);
    changes.add(to+1);
  }
  for (const date of window.periodAtlasAt.changeYears) changes.add(date);
  for (const date of window.annualControlAt.changeYears) changes.add(date);
  for (const point of window.ATLAS_DATED_PLACES) changes.add(point.from);
  const frames = [...changes].filter(y => y && y >= firstYear && y <= lastYear).sort((a,b)=>a-b).map(atYear);
  window.GLOBE_HISTORY = {eras, frames, atYear};
})();
