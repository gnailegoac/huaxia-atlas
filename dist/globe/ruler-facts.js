(() => {
  'use strict';
  function index(records = []) {
    const byPolity = new Map();
    for (const row of records) {
      if (!byPolity.has(row.polity)) byPolity.set(row.polity, []);
      byPolity.get(row.polity).push(row);
    }
    return byPolity;
  }
  const curated = index(window.CURATED_WORLD_RULERS);
  const imported = index(window.WORLD_RULER_RECORDS);
  const regional = index(window.REGIONAL_RULER_RECORDS);
  const korea = index(window.KOREAN_RULERS);
  const ancient = index(window.ANCIENT_RULERS);
  const mesopotamia = index(window.MESOPOTAMIAN_RULERS);
  const authorities = [window.CHINA_AUTHORITY,window.ASIA_AUTHORITY,window.WEST_AUTHORITY,
    window.WORLD_AUTHORITY,window.VENICE_AUTHORITY,window.ROMAN_MAGISTRATES].flatMap(table => table || []);
  const authorityByPolity = {
    local:index(authorities.filter(r => r.area === 'local')),
    world:index(authorities.filter(r => r.area === 'world')),
  };
  const koreanKey = {朝鲜:'Joseon',高丽:'Goryeo','Unified Silla':'Silla'};
  // These exceptions refer to a particular dated polity, including known
  // discrepancies between the map's source interval and a sovereign's reign.
  const exceptions = [
    ...[[1268,1270],[1292,1293],[1314,1315],[1415,1416]].map(([from,to])=>
      ['world','Papal States',from,to,'vacant','依教廷历任名录，此年年末宗座出缺','罗马教廷 · 历任教宗与任期',
        'https://www.vatican.va/content/vatican/en/holy-father.html']),
    ['world','Roman Republic',-375,-371,'republic','共和政体。传统年表记作未选出最高政务官的时期，持续年数在古代记载中有分歧。','《古典季刊》· 罗马早期缺官期的年代问题',
      'https://www.cambridge.org/core/journals/classical-quarterly/article/diodorus-and-the-length-of-the-solitvdo-magistratvvm/E35B3E76E719E38C7CD1BC5C22866245'],
    ...[-333,-324,-309,-301].map(year=>['world','Roman Republic',year,year,'republic',
      '共和政体。部分古代年表单列为「独裁官年」，不同年表对此年的记载有分歧。','C. S. Mackay｜罗马早期纪年与独裁官年',
      'https://sites.ualberta.ca/~csmackay/Consuls.List.html']),
    ['world','Roman Republic',-509,-28,'republic','共和政体，无国王','罗马共和国的政制',
      'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/roman-republic'],
    ['world','Republic of Venice',1100,1644,'republic','共和国，由选举产生总督','威尼斯总督府博物馆 · 总督与共和国',
      'https://palazzoducale.visitmuve.it/en/building-and-history/'],
    ['world','Icelandic Commonwealth',930,1261,'republic','自由邦，由议会和地方首领治理','冰岛议会 · 议会史',
      'https://www.althingi.is/pdf/enska.pdf#page=9'],
    ['world','Dutch Republic',1588,1644,'republic','共和国，由联省议会执政','大都会艺术博物馆 · 低地国家年表',
      'https://www.metmuseum.org/zh/toah/ht/08/euwl'],
    ['world','Republic of Florence',1494,1511,'republic','共和国，由选举产生官员','大都会艺术博物馆 · 佛罗伦萨的政制变迁',
      'https://www.metmuseum.org/exhibitions/listings/2021/medici-portraits-and-politics/exhibition-galleries'],
    ['world','Republic of Florence',1434,1493,'republic','共和国，设执政团与议会','布朗大学 · 佛罗伦萨公职档案与政制沿革',
      'https://cds.library.brown.edu/projects/tratte/historicalOverview.html'],
    ['world','Republic of Florence',1527,1529,'republic','共和国，由选举产生官员','大都会艺术博物馆 · 佛罗伦萨的政制变迁',
      'https://www.metmuseum.org/exhibitions/listings/2021/medici-portraits-and-politics/exhibition-galleries'],
    ['local','西汉',6,8,'regency','刘婴被立为皇太子，未即帝位','辛德勇 · 改订西汉新莽纪年表',
      'https://zggds.pku.edu.cn/docs/20200628203020311248.pdf#page=11'],
    ['world','Achaemenid Empire',-424,-424,'uncertain','阿尔塔薛西斯一世在十二月下旬仍在位，年末交接日期不详','Jona Lendering · 阿契美尼德王表',
      'https://www.livius.org/articles/dynasty/achaemenids/achaemenid-kings'],
    ['local','唐',683,683,'vacant','高宗于十二月去世，中宗于次年一月即位','中央研究院 · 唐高宗去世与中宗即位日期',
      'https://www11.ihp.sinica.edu.tw/storage/w2_file/1471iwFGrCg.pdf#page=17'],
    ['world','Goryeo',1392,1394,'ended','高丽于1392年被朝鲜王朝取代，底图仍沿用旧疆域','大都会艺术博物馆 · 朝鲜半岛历代君主',
      'https://www.metmuseum.org/toah/hd/koru/hd_koru.htm'],
    ['world','Unified Silla',935,935,'ended','敬顺王于本年归降高丽','《国际韩国史学刊》· 新罗归降高丽',
      'https://ijkh.khistory.org/upload/pdf/ijkh-22-1-139.pdf#page=22'],
    ['world','Baekje',660,660,'ended','义慈王于本年降唐，百济复国运动仍在继续','百济历史遗迹地区 · 百济的灭亡与复国运动',
      'https://new.baekje-heritage.or.kr/html/en/historic/historic_010102.html'],
    ['world','Rashidun Caliphate',661,665,'ended','哈桑于661年让位，倭马亚王朝开始统治','《伊朗百科全书》· 哈桑让位',
      'https://www.iranicaonline.org/articles/hasan-b-ali/'],
    ['world','Fatimid Caliphate',1171,1176,'ended','法蒂玛哈里发国于1171年终结','大都会艺术博物馆 · 阿拉伯半岛年表',
      'https://www.metmuseum.org/toah/ht/07/wap.html'],
    ['world','Mughal Empire',1540,1554,'interrupted','胡马雍于1540年失去德里王位，1555年复位','大都会艺术博物馆 · 南亚年表',
      'https://www.metmuseum.org/toah/ht/08/ssa.html'],
    ['world','Phoenicia',-1500,-300,'grouped','推罗、西顿等城邦各有统治者','大都会艺术博物馆 · 腓尼基诸城邦',
      'https://www.metmuseum.org/essays/the-phoenicians-1500-300-b-c'],
    ['world','Republic of Ragusa',1375,1644,'republic','共和国，由议会选举执政官','尼拉·隆扎 · 杜布罗夫尼克共和国的选举制度',
      'https://hrcak.srce.hr/file/30910#page=5'],
    ['world','Teotihuacan',-100,700,'uncertain','考古证据尚不足以确定由一人还是多人统治','Smarthistory · 特奥蒂瓦坎的政治组织',
      'https://smarthistory.org/teotihuacan-2'],
  ];
  function during(rows, year) {
    return rows?.filter(r => r.from <= year && year <= r.to) || [];
  }
  function polityKey(region) {
    return region.world ? (region.originalName||'').replace(/^\((.*)\)$/,'$1') : region.name;
  }
  window.addGoverningAuthorities = (info,region) => {
    if (region.groupedPolities || info.rulerCoverage==='ended') return;
    const index=authorityByPolity[region.world?'world':'local'];
    const rows=during(index.get(polityKey(region)),info.year);
    if (!rows.length) return;
    info.authorityRows=rows;
    const vacancy=rows.find(r=>r.throneStatus);
    if (vacancy && !info.ruler && !['vacant','regency'].includes(info.rulerCoverage)) {
      info.rulerCoverage=vacancy.throneStatus;
      info.rulerStatus=vacancy.throneNote;
      info.rulerSource=vacancy.source;
      info.rulerSourceUrl=vacancy.sourceUrl;
    }
  };
  window.datedRulerFacts = (region,year) => {
    if (region.groupedPolities) return {rulerCoverage:'grouped',rulerStatus:'多个政权合绘，各有统治者'};
    const key = polityKey(region);
    const exception = exceptions.find(([area,polity,from,to]) =>
      area === (region.world ? 'world' : 'local') && polity === key && from <= year && year <= to);
    if (exception) {
      const [, , , ,rulerCoverage,rulerStatus,rulerSource,rulerSourceUrl] = exception;
      return {rulerCoverage,rulerStatus,rulerSource,rulerSourceUrl};
    }
    // A hand-checked account may identify co-rulers or a local branch of a dynasty.
    // Use all its active entries, without mixing in duplicates from another source.
    const sets = region.world ? [curated.get(key),korea.get(koreanKey[key]||key),ancient.get(key),mesopotamia.get(key),imported.get(key)]
      : [regional.get(key),korea.get(koreanKey[key])];
    for (const records of sets) {
      const rows = during(records,year);
      if (rows.length) return {rulerCoverage:'named',ruler:rows.map(r=>r.name).join('、'),rulerRows:rows,
        rulerSource:rows[0].source,rulerSourceUrl:rows[0].sourceUrl};
    }
    return {rulerCoverage:'unrecorded',rulerStatus:'本年统治者尚未收录'};
  };
})();
