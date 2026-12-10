(() => {
  'use strict';

  const records = [];
  function add(polity, source, sourceUrl, scope, intervals) {
    for (const [from, to, name] of intervals) {
      records.push({polity, from, to, name, kind: '国王', source, sourceUrl, scope});
    }
  }

  // These are display windows, not accession or death dates. Both competing
  // reconstructions printed in the ORACC king table must place the king on the
  // throne. Omit their boundary years when the December incumbent is unclear.
  add('Assyria', 'ORACC · 中亚述泥版纪年与年官表',
    'https://oracc.museum.upenn.edu/tcma/Eponyms/',
    '中亚述时期。两套编年均将所选年份置于这位国王任内。', [
      [-1379, -1365, '埃瑞巴·阿达德一世'],
      [-1352, -1329, '阿淑尔·乌巴里特一世'],
      [-1294, -1275, '阿达德·尼拉里一世'],
      [-1262, -1245, '沙尔玛那塞尔一世'],
      [-1232, -1208, '图库尔提·尼努尔塔一世'],
      [-1180, -1180, '尼努尔塔·阿匹尔·埃库尔'],
      [-1167, -1135, '阿淑尔·丹一世'],
    ]);

  // Brinkman's dates are printed alongside the Chinese king-name index in
  // 《同步王表》译注. Allow for the alternate accession-year numbering in
  // ORACC. The last row stops at the final year of the map key "Assyria".
  add('Assyria', '《同步王表》译注 · 国王纪年索引',
    'https://fh.pku.edu.cn/docs/2019-03/20190309223155472850.pdf#page=16',
    '采用亚述王表和年官年代序列，保留任期中段。', [
      [-1130, -1116, '阿淑尔·赖沙·伊施一世'],
      [-1113, -1077, '提格拉特帕拉沙尔一世'],
      [-1072, -1057, '阿淑尔·贝尔·卡拉'],
      [-1052, -1051, '沙姆希·阿达德四世'],
      [-1048, -1032, '亚述那西尔帕一世'],
      [-1029, -1020, '沙尔玛那塞尔二世'],
      [-1017, -1014, '阿淑尔·尼拉里四世'],
      [-1011, -973, '阿淑尔·拉比二世'],
      [-970, -968, '阿淑尔·赖沙·伊施二世'],
      [-965, -936, '提格拉特帕拉沙尔二世'],
      [-933, -913, '阿淑尔·丹二世'],
      [-910, -901, '阿达德·尼拉里二世'],
    ]);

  // The Amarna correspondence and the Assyrian intervention establish the
  // identity and sequence. Keep only a few years inside the alternative
  // absolute placements for each of these long reigns. See R. Krauss,
  // https://austriaca.at/0xc1aa5576_0x0032a11a.pdf (discussion of KN 9).
  add('Babylonia', '《伊朗百科全书》· 加喜特王朝与阿玛尔纳书信',
    'https://www.iranicaonline.org/articles/kassites/',
    '加喜特王朝。绝对年代有争议，此处只显示可相互印证的任期中段。', [
      [-1340, -1335, '布尔纳布里亚什二世'],
      [-1314, -1310, '库里伽尔祖二世'],
    ]);

  // For the centuries after the fall of the Kassites, Beaulieu (2018,
  // chapters 6 and 7) shifts the established Brinkman chronology by four
  // years. Use the interior common to both. Babylon's earlier and later
  // dynasty entries in our map are disjoint; neither permits extending a row
  // through a blank map interval.
  // Comparison: https://onlinelibrary.wiley.com/doi/book/10.1002/9781119257561
  add('Babylonia', '《同步王表》译注 · 与博利厄《巴比伦史》编年互校',
    'https://fh.pku.edu.cn/docs/2019-03/20190309223155472850.pdf#page=16',
    '后加喜特时期。绝对年代有数年分歧，此处取两套编年的共同区间。', [
      [-1094, -1083, '马尔都克·纳丁·阿赫赫'],
      [-1076, -1070, '马尔都克·沙皮克·泽瑞'],
      [-1063, -1048, '阿达德·阿普拉·伊地那'],
      [-1028, -1027, '纳布·舒穆·利布尔'],
      [-1020, -1009, '辛巴尔·施帕克'],
      [-999, -989, '乌尔玛什·沙金·舒米'],
      [-973, -944, '那布·穆金·阿普利'],
    ]);

  // A kudurru places Nabu-apla-iddina at Sippar in 857. In 851–850
  // Shalmaneser III helped Marduk-zakir-shumi suppress his brother's revolt.
  // 849–826 falls within the reign in both Robson and Beaulieu's chronologies.
  add('Babylonia', 'ORACC · 巴比伦王室与学者年代对照表',
    'https://oracc.museum.upenn.edu/cams/akno/babylonianscholars/b1middlebabylonian/',
    '王室授职和土地文书可与亚述编年互证。', [
      [-857, -857, '那布·阿普拉·伊地那'],
      [-849, -826, '马尔都克·扎基尔·舒米一世'],
    ]);

  add('Babylonia', '格兰特·弗雷姆 · 亚述与巴比伦国王年表',
    'https://oracc.museum.upenn.edu/saao/knpp/downloads/frame_jcsms3.pdf#page=3',
    '巴比伦王位。此时亚述另有在位君主。', [
      [-650, -649, '沙玛什·舒玛·乌金'],
      [-647, -631, '坎达拉努'],
    ]);

  // ABC 5, obverse 9–11: Nabopolassar died in Abu, and his son took the
  // throne in Ululu (September 605 BCE), before the end of the civil year.
  add('Babylonia', '《巴比伦编年史》第五册 · 尼布甲尼撒即位记',
    'https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-5-jerusalem-chronicle',
    '新巴比伦王朝。前605年按当年九月的王位交接显示。', [
      [-615, -606, '那波帕拉萨尔'],
      [-605, -601, '尼布甲尼撒二世'],
    ]);

  window.MESOPOTAMIAN_RULERS = records;
})();
