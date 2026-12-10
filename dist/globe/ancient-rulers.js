(() => {
  'use strict';
  const records=[];
  function kingdom(polity,source,sourceUrl,rows,scope) {
    for(const [from,to,name] of rows)records.push({polity,from,to,name,kind:'国王',source,sourceUrl,scope});
  }
  // An accession year is distinct from regnal year one in the Babylonian sources.
  // Leave disputed transitions out if the ruler in December is uncertain.
  kingdom('Achaemenid Empire','Jona Lendering · 阿契美尼德王朝即位与去世日期',
    'https://www.livius.org/articles/dynasty/achaemenids/achaemenid-kings',[
      [-559,-531,'居鲁士二世'],[-530,-523,'冈比西斯二世'],[-522,-487,'大流士一世'],
      [-486,-466,'薛西斯一世'],[-465,-425,'阿尔塔薛西斯一世'],[-423,-405,'大流士二世'],
      [-404,-359,'阿尔塔薛西斯二世'],[-358,-339,'阿尔塔薛西斯三世'],
      [-338,-337,'阿尔塔薛西斯四世'],[-336,-331,'大流士三世'],
    ]);
  kingdom('Neo-Babylonian Empire','Francis Joannès · 新巴比伦王表',
    'https://www.sbl-site.org/assets/pdfs/pubs/061559P-front.pdf#page=27',[
      [-626,-606,'那波帕拉萨尔'],[-605,-563,'尼布甲尼撒二世'],[-562,-561,'阿梅尔·马尔杜克'],
      [-560,-557,'涅里格利沙尔'],[-556,-540,'那波尼德'],
    ]);
  kingdom('Kingdom of Kush','大都会艺术博物馆 · 古代苏丹君主表',
    'https://www.metmuseum.org/toah/hd/sudan/hd_sudan.htm',[
      [-734,-723,'皮耶'],[-689,-665,'塔哈尔卡'],[-663,-658,'坦沃塔玛尼'],
      [-620,-595,'安拉马尼'],[-590,-570,'阿斯佩尔塔'],
    ],'库施纳帕塔王朝，部分在位年代为约数');
  kingdom('Elam','《伊朗百科全书》· 埃兰史',
    'https://www.iranicaonline.org/articles/elam-i/',[
      [-742,-718,'胡姆班·努加什一世'],[-715,-700,'舒特鲁克·纳洪特二世'],
      [-687,-682,'胡姆班·哈尔塔什一世'],[-679,-676,'胡姆班·哈尔塔什二世'],
      [-673,-665,'乌尔塔克'],
    ],'新埃兰时期，按《伊朗百科全书》纪年');
  window.ANCIENT_RULERS=records;
})();
