// Year-end officeholders. The intervals below exclude vacancies between elections.
(() => {
  const palace = 'https://www.visitmuve.it/wp-content/uploads/2021/05/DOWNLOADS-IL-DOGE-ITA-ENG-2020.pdf#page=4';
  const chronology = 'https://www.archontology.org/nations/italy/republic_of_venice/00_1192_1797_d.php';
  const polity = 'Republic of Venice';
  const doges = [
    [1100, 1101, '维塔莱·米凯利一世', 'Vitale I Michiel'],
    [1102, 1117, '奥尔德拉福·法利耶尔', 'Ordelaffo Falier', '按总督府年表，1118年由多梅尼科·米凯利继任。另有研究将交接定于1116年底至1117年初。'],
    [1118, 1128, '多梅尼科·米凯利', 'Domenico Michiel'],
    [1130, 1147, '彼得罗·波拉尼', 'Pietro Polani'],
    [1148, 1155, '多梅尼科·莫罗西尼', 'Domenico Morosini'],
    [1156, 1171, '维塔莱·米凯利二世', 'Vitale II Michiel'],
    [1172, 1177, '塞巴斯蒂亚诺·齐亚尼', 'Sebastiano Ziani'],
    [1178, 1191, '奥里奥·马斯特罗皮耶罗', 'Orio Mastropiero', '1178年经选举继任总督，1192年辞职。', '《意大利人物传记辞典》奥里奥·马斯特罗皮耶罗传', 'https://www.treccani.it/enciclopedia/orio-mastropiero_(Dizionario-Biografico)/'],
    [1192, 1204, '恩里科·丹多洛', 'Enrico Dandolo'],
    [1205, 1228, '彼得罗·齐亚尼', 'Pietro Ziani'],
    [1229, 1248, '雅科波·蒂埃波罗', 'Iacopo Tiepolo'],
    [1249, 1252, '马里诺·莫罗西尼', 'Marino Morosini'],
    [1253, 1267, '雷涅尔·泽诺', 'Renier Zen'],
    [1268, 1274, '洛伦佐·蒂埃波罗', 'Lorenzo Tiepolo'],
    [1275, 1279, '雅科波·孔塔里尼', 'Iacopo Contarini'],
    [1280, 1288, '乔瓦尼·丹多洛', 'Giovanni Dandolo'],
    [1289, 1310, '彼得罗·格拉代尼戈', 'Pietro Gradenigo'],
    [1311, 1311, '马里诺·佐尔齐', 'Marino Zorzi'],
    [1312, 1327, '乔瓦尼·索兰佐', 'Giovanni Soranzo'],
    [1329, 1338, '弗朗切斯科·丹多洛', 'Francesco Dandolo'],
    [1339, 1341, '巴尔托洛梅奥·格拉代尼戈', 'Bartolomeo Gradenigo'],
    [1343, 1353, '安德烈亚·丹多洛', 'Andrea Dandolo'],
    [1354, 1354, '马里诺·法利耶罗', 'Marin Faliero'],
    [1355, 1355, '乔瓦尼·格拉代尼戈', 'Giovanni Gradenigo'],
    [1356, 1360, '乔瓦尼·多尔芬', 'Giovanni Dolfin'],
    [1361, 1364, '洛伦佐·切尔西', 'Lorenzo Celsi'],
    [1365, 1367, '马尔科·科尔内尔', 'Marco Corner'],
    [1368, 1381, '安德烈亚·孔塔里尼', 'Andrea Contarini'],
    [1382, 1399, '安东尼奥·韦尼耶尔', 'Antonio Venier'],
    [1400, 1412, '米凯莱·斯泰诺', 'Michele Steno'],
    [1414, 1422, '托马索·莫切尼戈', 'Tommaso Mocenigo'],
    [1423, 1456, '弗朗切斯科·福斯卡里', 'Francesco Foscari'],
    [1457, 1461, '帕斯夸莱·马利皮耶罗', 'Pasquale Malipiero'],
    [1462, 1470, '克里斯托福罗·莫罗', 'Cristoforo Moro'],
    [1471, 1472, '尼科洛·特龙', 'Nicolò Tron'],
    [1473, 1473, '尼科洛·马尔切洛', 'Nicolò Marcello'],
    [1474, 1475, '彼得罗·莫切尼戈', 'Pietro Mocenigo'],
    [1476, 1477, '安德烈亚·文德拉明', 'Andrea Vendramin'],
    [1478, 1484, '乔瓦尼·莫切尼戈', 'Giovanni Mocenigo'],
    [1485, 1485, '马尔科·巴尔巴里戈', 'Marco Barbarigo'],
    [1486, 1500, '阿戈斯蒂诺·巴尔巴里戈', 'Agostino Barbarigo'],
    [1501, 1520, '莱奥纳尔多·洛雷丹', 'Leonardo Loredan'],
    [1521, 1522, '安东尼奥·格里马尼', 'Antonio Grimani'],
    [1523, 1537, '安德烈亚·格里蒂', 'Andrea Gritti'],
    [1539, 1544, '彼得罗·兰多', 'Pietro Lando'],
    [1545, 1552, '弗朗切斯科·多纳', 'Francesco Donà'],
    [1553, 1553, '马尔坎托尼奥·特雷维桑', 'Marcantonio Trevisan'],
    [1554, 1555, '弗朗切斯科·韦尼耶尔', 'Francesco Venier'],
    [1556, 1558, '洛伦佐·普留利', 'Lorenzo Priuli'],
    [1559, 1566, '吉罗拉莫·普留利', 'Girolamo Priuli'],
    [1567, 1569, '彼得罗·洛雷丹', 'Pietro Loredan'],
    [1570, 1576, '阿尔维塞·莫切尼戈一世', 'Alvise I Mocenigo'],
    [1577, 1577, '塞巴斯蒂亚诺·韦尼耶尔', 'Sebastiano Venier'],
    [1578, 1584, '尼科洛·达·蓬特', 'Nicolò da Ponte'],
    [1585, 1594, '帕斯夸莱·奇科尼亚', 'Pasquale Cicogna'],
    [1595, 1604, '马里诺·格里马尼', 'Marino Grimani'],
    [1606, 1611, '莱奥纳尔多·多纳', 'Leonardo Donà'],
    [1612, 1614, '马尔坎托尼奥·梅莫', 'Marcantonio Memmo'],
    [1615, 1617, '乔瓦尼·本博', 'Giovanni Bembo'],
    [1618, 1622, '安东尼奥·普留利', 'Antonio Priuli'],
    [1623, 1623, '弗朗切斯科·孔塔里尼', 'Francesco Contarini'],
    [1625, 1628, '乔瓦尼·科尔内尔一世', 'Giovanni I Corner'],
    [1630, 1630, '尼科洛·孔塔里尼', 'Nicolò Contarini'],
    [1631, 1644, '弗朗切斯科·埃里佐', 'Francesco Erizzo'],
  ];
  const records = doges.map(([from, to, name, original, note = '威尼斯经选举产生的元首，与共和国政务机构共同治理。', source = '威尼斯总督府博物馆《威尼斯总督年表》', sourceUrl = palace]) => ({
    area: 'world', polity, from, to, name, role: '总督', office: true,
    scope: original + '。' + note, source, sourceUrl,
  }));

  // Two deputies can be identified by name. The other gaps have dated evidence
  // for the vacancy but no known deputy in this chronology.
  const interregna = [
    [1328, '总督职位', '空缺', '乔瓦尼·索兰佐于12月31日去世，新任总督于次年1月就职。'],
    [1342, '总督职位', '空缺', '巴尔托洛梅奥·格拉代尼戈于12月28日去世，次年1月由安德烈亚·丹多洛继任。'],
    [1413, '总督职位', '空缺', '米凯莱·斯泰诺于12月26日去世，托马索·莫切尼戈于次年1月接任。'],
    [1538, '代理总督', '彼得罗·兰多', 'Pietro Lando。12月28日总督去世后，以副总督身份代理，次年1月正式就任总督。'],
    [1605, '代理总督', '科斯坦蒂诺·雷尼尔', 'Costantino Renier。12月25日总督去世后，以副总督身份代理，至次年1月。'],
    [1624, '总督职位', '空缺', '弗朗切斯科·孔塔里尼于12月去世，新任总督于次年1月就职。'],
    [1629, '总督职位', '空缺', '乔瓦尼·科尔内尔于12月23日去世，新任总督于次年1月就职。'],
  ];
  for (const [year, role, name, scope] of interregna) {
    records.push({area: 'world', polity, from: year, to: year, name, role, office: true, scope,
      source: 'Archontology《威尼斯共和国总督与代理人年表》', sourceUrl: chronology});
  }
  records.push({
    area: 'world', polity, from: 1129, to: 1129, name: '年末任职者待考', role: '总督职位', office: true,
    scope: '多梅尼科·米凯利在1129年底至1130年初辞任。其继任者彼得罗·波拉尼最早见于1130年5月的文献。',
    source: '《意大利人物传记辞典》多梅尼科·米凯利传',
    sourceUrl: 'https://www.treccani.it/enciclopedia/domenico-michiel_(Dizionario-Biografico)/',
  });
  window.VENICE_AUTHORITY = records.sort((a, b) => a.from - b.from);
})();
