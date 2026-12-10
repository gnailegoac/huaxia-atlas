(() => {
  'use strict';

  const records = [];
  function add(area, polity, source, sourceUrl, terms) {
    for (const [from, to, name, role, scope, throneNote] of terms) {
      const record = {area, polity, from, to, name, role, scope, source, sourceUrl};
      if (throneNote) Object.assign(record, {throneStatus: 'vacant', throneNote});
      records.push(record);
    }
  }

  // Dates include the last year-end in office. In particular the chronology of
  // the few weeks immediately after Ögödei's death in December 1241 is disputed.
  add('local', '大蒙古国', '爱丁堡大学出版社《赫拉特史》第二章',
    'https://www.cambridge.org/core/books/abs/history-of-herat/mongol-imperial-policies-and-herat/18593475FE3BFE90B9E89F0E3A801E79', [
      [1227, 1228, '拖雷', '监国', '成吉思汗之子，在推举新大汗前主持汗廷事务',
        '成吉思汗去世后，大汗之位空缺至1229年窝阔台即位'],
      [1242, 1245, '脱列哥那（乃马真后）', '皇后称制', '窝阔台的皇后，在诸王推举新大汗前主持汗廷事务',
        '窝阔台去世后，大汗之位空缺至1246年贵由即位'],
      [1248, 1250, '海迷失皇后', '皇后称制', '贵由的皇后主持汗廷事务，继承人选仍由诸王角逐',
        '贵由去世后，大汗之位空缺至1251年蒙哥即位'],
    ]);

  add('local', '西辽', '《牛津亚洲史研究百科》· 西辽',
    'https://doi.org/10.1093/acrefore/9780190277727.013.59', [
      [1143, 1150, '萧塔不烟', '皇后权国', '耶律大石去世后执政，使用自己的年号“咸清”'],
      [1163, 1176, '耶律普速完', '承天太后权国', '受兄长耶律夷列遗命执政，使用自己的年号“崇福”'],
    ]);

  const koreanEncyclopedia = '韩国学中央研究院《韩国民族文化大百科》';
  add('local', '高丽', koreanEncyclopedia + ' · 崔忠献', 'https://encykorea.aks.ac.kr/Article/E0057707', [
    [1196, 1196, '崔忠献', '武臣执政', '与弟崔忠粹推翻李义旼，掌握朝政'],
    [1197, 1218, '崔忠献', '武臣执政', '在高丽国王之下执掌军政，干预王位废立'],
  ]);
  add('local', '高丽', koreanEncyclopedia + ' · 崔忠粹', 'https://encykorea.aks.ac.kr/Article/E0057704', [
    [1196, 1196, '崔忠粹', '武臣', '与兄崔忠献发动政变并分享权力'],
  ]);
  add('local', '高丽', koreanEncyclopedia + ' · 崔瑀', 'https://encykorea.aks.ac.kr/Article/E0057502', [
    [1219, 1248, '崔瑀（崔怡）', '武臣执政', '承接其父崔忠献的军政权力，控制朝廷人事'],
  ]);
  add('local', '高丽', koreanEncyclopedia + ' · 崔沆', 'https://encykorea.aks.ac.kr/Article/E0057744', [
    [1249, 1256, '崔沆', '武臣执政', '继父亲崔瑀执政，掌握江华朝廷的军政'],
  ]);
  add('local', '高丽', koreanEncyclopedia + ' · 崔竩', 'https://encykorea.aks.ac.kr/Article/E0057570', [
    [1257, 1257, '崔竩', '武臣执政', '继父亲崔沆执政，是崔氏武臣政权的末代掌权者'],
  ]);
  add('local', '高丽', koreanEncyclopedia + ' · 金俊', 'https://encykorea.aks.ac.kr/Article/E0010548', [
    [1258, 1267, '金俊（金仁俊）', '武臣执政', '推翻崔氏政权后，掌握高丽军政'],
  ]);
  // His death in the twelfth lunar month of 1268 fell in January 1269.
  add('local', '高丽', '韩国国史编纂委员会《高丽史节要》· 金俊遇害', 'https://db.history.go.kr/goryeo/itemLevelKrList.do?itemId=kj&parentId=kj_018_0010_0100_0110&types=o', [
    [1268, 1268, '金俊（金仁俊）', '武臣执政', '年末仍掌兵权，次年一月在江华遇害'],
  ]);
  add('local', '高丽', '韩国国史编纂委员会 · 林衍与高丽元宗', 'https://db.history.go.kr/item/compareViewer.do?levelId=jo_021r_0010_0010_0270', [
    [1269, 1269, '林衍', '武臣执政', '掌握军政，一度废黜元宗，元宗于当年复位'],
  ]);

  add('world', 'Heian Japan', '《日本宗教研究》· 汉布里克论《愚管抄》，第49页',
    'https://dl.ndl.go.jp/view/download/digidepo_9591196_po_73.pdf?alternativeNo=&contentNo=1#page=13', [
      [1087, 1128, '白河上皇', '院政', '让位后主持朝政，历堀河、鸟羽、崇德三朝'],
      [1129, 1155, '鸟羽上皇', '院政', '白河上皇去世后，接掌院政'],
    ]);
  add('world', 'Kamakura Shogunate', '镰仓市 · 北条政子与镰仓幕府',
    'https://www.city.kamakura.kanagawa.jp/kouhou/kamakura/21/t211101-6.html', [
      [1219, 1224, '北条政子', '幕府主政者', '源实朝遇害后，代年幼的九条赖经主持幕政，与北条氏执权共掌政务'],
    ]);
  add('world', 'Kamakura Shogunate', '镰仓市《历史风貌维持向上计划》· 执权政治',
    'https://www.city.kamakura.kanagawa.jp/fuuchi/documents/1shou.pdf#page=14', [
      [1219, 1223, '北条义时', '幕府执权', '在镰仓执掌幕政，与其姊北条政子共同执政'],
      [1224, 1241, '北条泰时', '幕府执权', '在镰仓领导武家政权，任内设评定众参与议政'],
      [1242, 1245, '北条经时', '幕府执权', '在镰仓主持幕府政务，任内主导将军更替'],
      [1246, 1255, '北条时赖', '幕府执权', '以执权身份主持幕政，巩固北条氏在镰仓的统治'],
      [1268, 1283, '北条时宗', '幕府执权', '主持镰仓幕政，任内组织御家人抵御元军'],
    ]);
  add('world', 'Kamakura Shogunate', '《国史大辞典》· 北条时赖',
    'https://japanknowledge.com/introduction/keyword.html?i=1159', [
      [1256, 1262, '北条时赖', '前任执权', '将执权之职交给北条长时，出家后仍掌幕府实权'],
    ]);
  add('world', 'Tokugawa Shogunate', '静冈市 · 德川家康与骏府',
    'https://www.city.shizuoka.lg.jp/s6725/p009496.html', [
      [1605, 1615, '德川家康', '大御所', '将军之位传给德川秀忠后，家康继续参与军政决策、主持外交'],
    ]);

  // The atlas has a separate, simultaneous Abbasid polygon in Egypt. These
  // two Buyid emirs governed Iraq; neither ruled that Egyptian territory.
  add('world', 'Abbasid Caliphate/Buyid Dynasty', '《伊朗百科全书》· 穆仪兹·道莱',
    'https://www.iranicaonline.org/articles/moezz-al-dawla/', [
      [947, 966, '穆仪兹·道莱（艾哈迈德）', '白益埃米尔', '掌握巴格达朝廷军政，阿拔斯哈里发继续在位'],
    ]);
  add('world', 'Abbasid Caliphate/Buyid Dynasty', '《伊朗百科全书》· 蒙古征服前的巴格达',
    'https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/', [
      [967, 969, '伊兹·道莱（巴赫蒂亚尔）', '白益埃米尔', '继承父亲在伊拉克的权力，控制巴格达朝廷'],
    ]);
  add('world', 'Fatimid Caliphate', '《伊朗百科全书》· 伊斯玛仪派史',
    'https://www.iranicaonline.org/articles/ismailism/iii-ismaili-history/', [
      [1074, 1093, '巴德尔·贾马利', '维齐尔兼统帅', '在法蒂玛哈里发之下掌管埃及的军队与政务'],
      [1094, 1120, '阿夫达勒·沙汉沙', '维齐尔兼统帅', '承接父亲巴德尔的军政权力，主导哈里发继承'],
    ]);
  add('world', 'Mughal Empire', '《伊朗百科全书》· 阿克巴',
    'https://www.iranicaonline.org/articles/akbar-i-mughal-india/', [
      [1556, 1559, '拜拉姆汗', '摄政', '为年少即位的阿克巴执掌莫卧儿军政'],
    ]);

  window.ASIA_AUTHORITY = records;
})();
