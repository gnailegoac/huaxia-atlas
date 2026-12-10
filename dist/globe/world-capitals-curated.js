// Dated seats for named Cliopatria polities. Bounds are inclusive year-end
// snapshots. A gap keeps a disputed date, occupation or interregnum unassigned.
(() => {
  'use strict';
  const capitals = [];
  const whc = id => ['联合国教科文组织世界遗产中心', 'https://whc.unesco.org/en/list/' + id + '/'];
  const nomination = id => ['世界遗产预备名单申报档案', 'https://whc.unesco.org/en/tentativelists/' + id + '/'];
  const iranica = article => ['《伊朗百科全书》', 'https://www.iranicaonline.org/articles/' + article + '/'];
  const met = essay => ['大都会艺术博物馆', 'https://www.metmuseum.org/essays/' + essay];
  function seat(polity, from, to, name, lon, lat, zone, reference, aliases, kind = '都城') {
    const [source, sourceUrl] = reference;
    capitals.push({polity, from, to, name, lon, lat, zone, kind, source, sourceUrl, aliases});
  }
  const asia = 'asia', africa = 'africa', europe = 'europe';

  seat('Sasanian Empire', 226, 636, '泰西封', 44.58, 33.09, asia, iranica('ctesiphon'), ['Ctesiphon', 'Tēsifōn']);
  seat('Caucasian Iberia', -200, 450, '姆茨赫塔', 44.72, 41.84, asia, whc(708), ['Mtskheta', 'მცხეთა']);
  seat('Caucasian Albania', -100, 400, '卡巴拉', 47.70, 40.90, asia,
    ['阿塞拜疆总统图书馆 · 高加索阿尔巴尼亚古都', 'https://unesco.preslib.az/en/page/WxkAXwEQpz'], ['Khabala', 'Cabalaca', 'Qabala']);
  seat('Cimmerian Bosporus', -400, 250, '潘提卡派翁', 36.47, 45.35, europe,
    ['《乌克兰百科全书》· Panticapaeum', 'https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CP%5CA%5CPanticapaeum'],
    ['Pantikapaion', 'Panticapaeum']);
  seat('Himyarite Kingdom', -100, 524, '扎法尔', 44.403, 14.211, asia,
    ['海德堡大学 · 希木叶尔都城扎法尔考古', 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/3180/1/Yule_zafar_2Bpics_2016.pdf'],
    ['Ẓafār', 'Tapharon', 'Saphar']);
  seat('Hadhramaut', -700, 220, '舍卜沃', 47.04, 15.37, asia, nomination(6855), ['Shabwah', 'Shabwa', 'Sabota']);
  seat('Maurya Empire', -320, -186, '华氏城', 85.16, 25.59, asia, met('mauryan-empire-ca-323-185-b-c'), ['Pāṭaliputra', 'Pataliputra', '波吒厘子城']);
  const sangam = ['印度国家艺术中心藏 · Early South Indian History', 'https://ignca.gov.in/Asi_data/35389.pdf#page=155'];
  seat('Early Pandyas', 1, 250, '马杜赖', 78.12, 9.92, asia, sangam, ['Maturai', 'Madurai', 'Madura']);
  seat('Early Cholas', 1, 250, '乌赖尤尔', 78.67, 10.83, asia, sangam, ['Uṟaiyūr', 'Uraiyur'], '王都');
  seat('Kushan Empire', 130, 180, '迦毕试', 69.32, 34.99, asia, iranica('kabul-ii-historical-geography'), ['Kāpiśa', 'Kapisa', '贝格拉姆'], '夏季王廷');

  seat('Timurid Empire', 1370, 1404, '撒马尔罕', 66.98, 39.65, asia, met('the-art-of-the-timurid-period-ca-1370-1507'), ['Samarqand', 'Samarkand']);
  const timurid = ['联合国教科文组织 · 帖木儿诸国史', 'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_IVa%20silk%20road_the%20timurid%20states%20in%20the%20fifteenth%20and%20sixteenth%20centuries.pdf'];
  seat('Timurid Empire', 1409, 1446, '赫拉特', 62.20, 34.35, asia, timurid, ['Herāt', 'Herat'], '沙哈鲁王廷');
  seat('Timurid Empire', 1459, 1468, '赫拉特', 62.20, 34.35, asia, timurid, ['Herāt', 'Herat'], '阿布·赛义德王廷');
  seat('Timurid Empire', 1470, 1506, '赫拉特', 62.20, 34.35, asia, iranica('herat-iii'), ['Herāt', 'Herat'], '呼罗珊王廷');
  seat('Aq Qoyunlu', 1469, 1496, '大不里士', 46.29, 38.08, asia, iranica('aq-qoyunlu'), ['Tabrīz', 'Tabriz']);
  seat('Safavid Dynasty', 1501, 1547, '大不里士', 46.29, 38.08, asia, iranica('safavids'), ['Tabrīz', 'Tabriz']);
  seat('Safavid Dynasty', 1548, 1597, '加兹温', 50.00, 36.27, asia, iranica('safavids'), ['Qazvīn', 'Qazvin']);
  seat('Khanate of Bukhara', 1599, 1644, '布哈拉', 64.42, 39.77, asia, iranica('bukhara-iii'), ['Bukhārā', 'Bukhara']);
  const mughal = ['《艺术史》· 莫卧儿宫廷驻地', 'https://academic.oup.com/arthistory/article-abstract/38/4/668/7278261'];
  seat('Mughal Empire', 1526, 1529, '阿格拉', 78.02, 27.18, asia, iranica('agra-city'), ['Āgra', 'Agra'], '巴布尔王廷');
  seat('Mughal Empire', 1565, 1570, '阿格拉', 78.02, 27.18, asia, iranica('agra-city'), ['Āgra', 'Agra']);
  seat('Mughal Empire', 1585, 1597, '拉合尔', 74.31, 31.59, asia, mughal, ['Lāhaur', 'Lahore']);
  seat('Mughal Empire', 1598, 1612, '阿格拉', 78.02, 27.18, asia, iranica('agra-city'), ['Āgra', 'Agra']);
  seat('Mughal Empire', 1628, 1628, '阿格拉', 78.02, 27.18, asia, mughal, ['Āgra', 'Agra']);
  seat('Mughal Empire', 1629, 1644, '阿克巴拉巴德', 78.02, 27.18, asia,
    ['东方钱币学会 · 沙贾汗第二年改名的铸币证据', 'https://www.orientalnumismaticsociety.org/archive/ONS_136.pdf#page=8'],
    ['Akbarābād', 'Akbarabad', 'Āgra', 'Agra', '阿格拉']);
  const deccan = nomination(5887);
  seat('Bahmani Sultanate', 1347, 1421, '古尔伯加', 76.84, 17.35, asia, deccan, ['Gulbarga', 'Aḥsanābād']);
  seat('Bahmani Sultanate', 1432, 1489, '比达尔', 77.52, 17.92, asia, deccan, ['Bīdar', 'Bidar']);
  seat('Bidar Sultanate', 1492, 1618, '比达尔', 77.52, 17.92, asia, deccan, ['Bīdar', 'Bidar']);
  seat('Bijapur Sultanate', 1490, 1644, '比贾布尔', 75.74, 16.83, asia, deccan, ['Bījāpūr', 'Bijapur']);
  seat('Golconda Sultanate', 1518, 1590, '戈尔康达', 78.40, 17.38, asia, deccan, ['Golkonda', 'Golconda']);
  seat('Golconda Sultanate', 1591, 1644, '海得拉巴', 78.47, 17.36, asia,
    ['印度内政部 · 海得拉巴城市沿革', 'https://bprd.mha.gov.in/uploads/pdf/201905071150110985311Report-1.pdf#page=165'], ['Hyderabad', 'Ḥaidarābād']);
  seat('Ahmadnagar Sultanate', 1494, 1599, '艾哈迈德讷格尔', 74.75, 19.09, asia,
    ['马哈拉施特拉邦地方志 · 尼扎姆沙希王朝', 'https://gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/History%20Part/History_II/chapter_3.pdf#page=6'],
    ['Ahmadnagar', 'Ahmednagar']);
  const bengal = ['印度国家艺术中心藏 · 孟加拉苏丹国建筑分期', 'https://ignca.gov.in/Asi_data/37526.pdf#page=84'];
  seat('Sultanate of Bengal', 1352, 1413, '潘杜阿', 88.16, 25.14, asia, bengal, ['Pandua', 'Firuzabad']);
  seat('Sultanate of Bengal', 1460, 1537, '高尔', 88.13, 24.87, asia, bengal, ['Gaur', 'Gauḍa', 'Lakhnauti']);

  const lanXang = ['国际古迹遗址理事会 · 琅勃拉邦', 'https://whc.unesco.org/document/153552#page=1'];
  seat('Lan Xang', 1353, 1559, '香通', 102.14, 19.89, asia, lanXang, ['Xieng Thong', 'Xièng Thong', '琅勃拉邦']);
  seat('Lan Xang', 1560, 1644, '万象', 102.61, 17.96, asia, lanXang, ['Viang Chan', 'Vientiane']);
  seat('Lan Na Kingdom', 1296, 1557, '清迈', 98.98, 18.79, asia, nomination(6003), ['Chiang Mai', 'Chiangmai']);
  seat('Sukhothai Kingdom', 1250, 1346, '素可泰', 99.82, 17.02, asia, whc(574), ['Sukhothai', 'Sukhodaya']);
  seat('Kingdom of Mrauk U', 1431, 1644, '妙乌', 93.20, 20.59, asia, nomination(824), ['Mrauk-U', 'Mrauk U', 'Myauk U']);
  const burma = ['《缅甸历史词典》· 阿瓦与勃固', 'https://ndl.ethernet.edu.et/bitstream/123456789/54155/1/61.pdf.pdf'];
  seat('Ava Kingdom', 1365, 1526, '阿瓦', 96.00, 21.86, asia, burma, ['Ava', 'Inwa']);
  seat('Hanthawaddy Kingdom', 1400, 1538, '勃固', 96.48, 17.34, asia, nomination(826), ['Pegu', 'Hanthawaddy', 'Bago']);
  seat('Toungoo Dynasty', 1555, 1598, '勃固', 96.48, 17.34, asia, burma, ['Pegu', 'Hanthawaddy', 'Bago']);
  seat('Toungoo Dynasty', 1635, 1644, '阿瓦', 96.00, 21.86, asia, burma, ['Ava', 'Inwa']);
  seat('Sultanate of Banten', 1552, 1644, '苏罗索万', 106.15, -6.04, asia,
    ['印度尼西亚教育文化部 · 万丹古城考古', 'https://repositori.kemendikdasmen.go.id/3951/1/archeological%20remains%20of%20banten%20lama.pdf#page=7'], ['Surasowan', 'Surosowan', '旧万丹']);
  seat('Dutch East India Company', 1619, 1644, '巴达维亚', 106.81, -6.14, asia,
    ['荷兰国家博物馆 · 东印度公司', 'https://www.rijksmuseum.nl/en/collection/node/The-Dutch-East-India-Company-VOC--45d4a3daf93e41baae6017768c3d93df'], ['Batavia', '雅加达'], '亚洲总督驻地');
  const thangLong = ['河内市政府 · 昇龙历史地名沿革', 'https://hanoi.gov.vn/van-hien-thang-long/thang-long-ha-noi-hanh-trinh-nghin-nam-doi-thay-phat-trien-42813733.htm'];
  seat('Lê Dynasty', 1428, 1429, '东都', 105.84, 21.04, asia, thangLong, ['Đông Đô', '昇龙']);
  seat('Lê Dynasty', 1430, 1526, '东京', 105.84, 21.04, asia, thangLong, ['Đông Kinh', '昇龙', '河内']);
  seat('Ryukyu Kingdom', 1429, 1644, '首里', 127.72, 26.22, asia,
    ['日本世界遗产申报档案 · 首里城', 'https://whc.unesco.org/uploads/nominations/972.pdf#page=40'], ['Shuri', '首里城']);
  // The shogun was in exile after 1573. The field describes the institution,
  // not an unbroken personal residence for each shogun.
  seat('Ashikaga Shogunate', 1392, 1564, '京都', 135.76, 35.02, asia, met('muromachi-period-1392-1573'), ['Kyōto', 'Kyoto'], '幕府驻地');
  seat('Ashikaga Shogunate', 1568, 1572, '京都', 135.76, 35.02, asia, met('muromachi-period-1392-1573'), ['Kyōto', 'Kyoto'], '幕府驻地');

  seat('Alodia', 600, 1500, '索巴', 32.68, 15.52, africa,
    ['《古物学》· 索巴的城市考古', 'https://www.cambridge.org/core/journals/antiquity/article/spatial-organisation-of-soba-a-medieval-capital-on-the-blue-nile/466B19906F3251FCDFDC910B006D8FB2'], ['Soba', 'Sōba']);
  seat('Makuria', 600, 1364, '通古尔', 30.52, 18.22, africa,
    ['《放射性碳》· 旧栋古拉考古研究', 'https://www.cambridge.org/core/journals/radiocarbon/article/question-of-burial-chronology-crypts-13-on-kom-h-at-old-dongola-sudan/766937F65B3635BCEA0B00DDD6837732'], ['Tungul', 'Toungoul', '旧栋古拉']);
  seat('Funj Sultanate', 1505, 1644, '森纳尔', 33.59, 13.61, africa,
    ['联合国苏丹机构 · 苏丹文化遗址', 'https://sudan.un.org/sites/default/files/2019-10/180520_WH%20sites%20Final%20en_0.pdf#page=22'], ['Sinnār', 'Sennar']);
  const fez = ['利兹大学 · 马林及瓦塔斯治下的非斯', 'https://etheses.whiterose.ac.uk/id/eprint/348/1/uk_bl_ethos_426809.pdf#page=10'];
  seat('Marinid Sultanate', 1269, 1464, '非斯', -4.98, 34.06, africa, fez, ['Fās', 'Fez', 'Fes']);
  seat('Wattasid Dynasty', 1472, 1548, '非斯', -4.98, 34.06, africa, fez, ['Fās', 'Fez', 'Fes']);
  const maghreb = ['大都会艺术博物馆 · 马格里布历史年表', 'https://www.metmuseum.org/toah/ht/08/afw'];
  seat('Saadi Sultanate', 1555, 1602, '马拉喀什', -8.00, 31.63, africa, maghreb, ['Marrākush', 'Marrakesh']);
  seat('Saadi Sultanate', 1628, 1644, '马拉喀什', -8.00, 31.63, africa, maghreb, ['Marrākush', 'Marrakesh']);
  seat('Hafsid Dynasty', 1229, 1346, '突尼斯', 10.17, 36.80, africa, maghreb, ['Tūnis', 'Tunis']);
  seat('Hafsid Dynasty', 1370, 1533, '突尼斯', 10.17, 36.80, africa, maghreb, ['Tūnis', 'Tunis']);
  const tlemcen = ['法国东方考古研究所 · 特莱姆森围城与王都', 'https://www.ifao.egnet.net/anisl/055/11#page=2'];
  seat('Zayyanid Dynasty', 1236, 1336, '特莱姆森', -1.32, 34.88, africa, tlemcen, ['Tilimsān', 'Tlemcen']);
  seat('Zayyanid Dynasty', 1360, 1515, '特莱姆森', -1.32, 34.88, africa, tlemcen, ['Tilimsān', 'Tlemcen']);
  seat('Adal Sultanate', 1520, 1567, '哈勒尔', 42.14, 9.31, africa, whc(1189), ['Harar', 'Harer']);
  const kongo = ['安哥拉世界遗产申报档案 · 刚果王都的改名', 'https://whc.unesco.org/document/159684#page=48'];
  seat('Kingdom of Kongo', 1491, 1567, '姆班扎刚果', 14.25, -6.27, africa, kongo, ['Mbanza Kongo']);
  seat('Kingdom of Kongo', 1588, 1599, '圣萨尔瓦多', 14.25, -6.27, africa, kongo, ['São Salvador', 'Mbanza Kongo']);
  seat('Michoacán', 1470, 1521, '钦聪灿', -101.58, 19.62, 'north-america',
    ['墨西哥文化部 · 钦聪灿王城', 'https://sic.cultura.gob.mx/ficha.php?estado_id=16&table=zona_arqueologica&table_id=61'], ['Tzintzuntzan', '钦聪灿城']);
  seat('Itza Mayans', 1525, 1644, '诺赫佩滕', -89.89, 16.93, 'north-america',
    ['塔亚萨尔考古项目 · 伊察王都的位置与名称', 'https://www.itzaarchaeology.com/wp-content/uploads/2014/07/Proyecto-Arqueologico-Tayasal-Informe-2012.pdf#page=3'], ['Noj Petén', 'Nojpetén', 'Taitza']);

  // Dagobert's court used Paris and several nearby palaces until his death in January 639.
  seat('Kingdom of the Franks', 629, 638, '巴黎', 2.35, 48.85, europe,
    ['《法国史辞典》· 达戈贝尔特一世的王廷', 'https://www.larousse.fr/archives/histoire_de_france/page/335'],
    ['Paris', 'Parisius'], '王廷驻地');
  const paris = ['《拉鲁斯百科全书》· 巴黎历史', 'https://www.larousse.fr/encyclopedie/divers/histoire_de_Paris/187123'];
  seat('Kingdom of France', 1200, 1417, '巴黎', 2.35, 48.85, europe, paris, ['Paris'], '政务中心');
  seat('Kingdom of France', 1436, 1587, '巴黎', 2.35, 48.85, europe, paris, ['Paris'], '政务中心');
  seat('Kingdom of France', 1594, 1644, '巴黎', 2.35, 48.85, europe, paris, ['Paris'], '政务中心');
  seat('Kingdom of England', 1330, 1641, '伦敦', -0.12, 51.50, europe,
    ['英国议会 · 威斯敏斯特的政府机构', 'https://www.parliament.uk/about/living-heritage/building/palace/estatehistory/the-middle-ages/henry-iii-palace/'],
    ['London', 'Westminster', '威斯敏斯特'], '政务中心');
  seat('Kingdom of England', 1642, 1644, '牛津', -1.25, 51.75, europe,
    ['牛津市议会 · 内战时期的牛津', 'https://www.oxford.gov.uk/downloads/file/698/post-medieval-oxford-1540-1800-#page=52'], ['Oxford'], '内战王廷');
  seat('Kingdom of England', 1642, 1644, '伦敦', -0.12, 51.50, europe,
    ['英国议会 · 威斯敏斯特与牛津的两方议会', 'https://www.parliament.uk/about/living-heritage/evolutionofparliament/parliamentaryauthority/civilwar/overview/presbyterians/'],
    ['London', 'Westminster', '威斯敏斯特'], '议会派驻地');
  seat('Kingdom of Scotland', 1470, 1602, '爱丁堡', -3.20, 55.95, europe, whc(728), ['Edinburgh']);
  const lisboa = ['里斯本市政府 · 城市历史年表', 'https://www.lisboa.pt/fileadmin/informacao/publicacoes/olisipografia/Historia_de_Lisboa-Tempos_Fortes.pdf'];
  seat('Kingdom of Portugal', 1255, 1579, '里斯本', -9.13, 38.71, europe,
    ['波尔图大学 · 里斯本王宫与迁都', 'https://sigarra.up.pt/flup/en/pub_geral.show_file?pi_doc_id=422642#page=3'], ['Lisboa', 'Lisbon']);
  seat('Kingdom of Portugal', 1640, 1644, '里斯本', -9.13, 38.71, europe, lisboa, ['Lisboa', 'Lisbon']);
  seat('Portuguese Empire', 1415, 1579, '里斯本', -9.13, 38.71, europe, lisboa, ['Lisboa', 'Lisbon'], '宗主国首都');
  seat('Portuguese Empire', 1640, 1644, '里斯本', -9.13, 38.71, europe, lisboa, ['Lisboa', 'Lisbon'], '宗主国王廷');
  const madrid = ['马德里市政府 · 哈布斯堡王朝宫廷年表', 'https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/ActividadesEducativasComplementarias/MadridUnLibroAbierto/BibliotecaDigital/Capitulos/ficheros/H14MadridDeLosAustriasIngles.pdf#page=6'];
  seat('Kingdom of Spain', 1561, 1581, '马德里', -3.71, 40.42, europe, madrid, ['Madrid']);
  seat('Kingdom of Spain', 1640, 1644, '马德里', -3.71, 40.42, europe, madrid, ['Madrid']);
  seat('Spanish Empire', 1561, 1580, '马德里', -3.71, 40.42, europe, madrid, ['Madrid'], '宗主国王廷');
  seat('Spanish Empire', 1581, 1582, '马德里', -3.71, 40.42, europe, madrid, ['Madrid'], '宗主国首都');
  seat('Spanish Empire', 1583, 1600, '马德里', -3.71, 40.42, europe, madrid, ['Madrid'], '宗主国王廷');
  seat('Spanish Empire', 1601, 1605, '巴利亚多利德', -4.73, 41.65, europe, madrid, ['Valladolid'], '宗主国王廷');
  seat('Spanish Empire', 1606, 1644, '马德里', -3.71, 40.42, europe, madrid, ['Madrid'], '宗主国王廷');
  const philip = ['亚速尔大学 · 腓力二世驻里斯本的时期', 'https://repositorio.uac.pt/server/api/core/bitstreams/daa52f84-28b8-451d-b56c-369287a09447/content#page=15'];
  seat('Kingdom of Spain', 1581, 1581, '里斯本', -9.13, 38.71, europe, philip, ['Lisboa', 'Lisbon'], '国王驻跸地');
  seat('Iberian Union', 1582, 1582, '里斯本', -9.13, 38.71, europe, philip, ['Lisboa', 'Lisbon'], '国王驻跸地');
  seat('Iberian Union', 1583, 1583, '马德里', -3.71, 40.42, europe,
    ['剑桥大学出版社 · 葡萄牙及其帝国的历史', 'https://fenix.iseg.ulisboa.pt/downloadFile/1126033050836544/A.%20R.%20Disney%20-%20A%20History%20of%20Portugal%20and%20the%20Portuguese%20Empire_%20From%20Beginnings%20to%201807%20%28Volume%201%29%20%282009%29.pdf#page=233'], ['Madrid'], '王廷');
  const papacy = met('the-papacy-during-the-renaissance');
  seat('Papal States', 1309, 1376, '阿维尼翁', 4.81, 43.95, europe, papacy, ['Avignon'], '教廷驻地');
  seat('Papal States', 1420, 1526, '罗马', 12.46, 41.90, europe, papacy, ['Roma', 'Rome'], '教廷驻地');
  seat('Papal States', 1529, 1644, '罗马', 12.46, 41.90, europe, papacy, ['Roma', 'Rome'], '教廷驻地');
  seat('Kingdom of Hungary', 1408, 1525, '布达', 19.04, 47.50, europe,
    ['匈牙利科学院 · 中世纪布达王城史', 'https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-to-1541'], ['Buda', 'Ofen', '布达佩斯']);
  seat('Kingdom of Bohemia', 1347, 1418, '布拉格', 14.40, 50.09, europe, whc(616), ['Praha', 'Prague']);
  seat('Kingdom of Bohemia', 1458, 1644, '布拉格', 14.40, 50.09, europe, whc(616), ['Praha', 'Prague'], '王国首府');
  seat('Grand Duchy of Lithuania', 1323, 1568, '维尔纽斯', 25.29, 54.69, europe, whc(541), ['Vilnia', 'Vilnius', 'Wilno']);
  // The Polish and Lithuanian crowns each had a seat under the Jagiellons.
  seat('House of Jagiellon', 1386, 1568, '克拉科夫', 19.94, 50.06, europe, whc(29), ['Kraków', 'Krakow', 'Cracovia'], '波兰王廷');
  seat('House of Jagiellon', 1386, 1568, '维尔纽斯', 25.29, 54.69, europe, whc(541), ['Vilnia', 'Vilnius', 'Wilno'], '立陶宛大公国首府');
  const warsaw = ['波兰教育部 · 齐格蒙特三世与迁都', 'https://zpe.gov.pl/a/zygmunt-iii-waza-warszawa-stolica-polski/D95nXV16k'];
  seat('Polish-Lithuanian Commonwealth', 1569, 1595, '克拉科夫', 19.94, 50.06, europe, warsaw, ['Kraków', 'Krakow', 'Cracovia'], '王廷');
  seat('Polish-Lithuanian Commonwealth', 1611, 1644, '华沙', 21.01, 52.25, europe, warsaw, ['Warszawa', 'Warsaw'], '王廷');
  seat('Grand Principality of Moscow', 1350, 1546, '莫斯科', 37.62, 55.75, europe, whc(545), ['Москва', 'Moskva', 'Moscow'], '大公驻地');
  seat('Tsardom of Russia', 1547, 1609, '莫斯科', 37.62, 55.75, europe, whc(545), ['Москва', 'Moskva', 'Moscow']);
  seat('Tsardom of Russia', 1565, 1571, '亚历山德罗夫镇', 38.74, 56.40, europe,
    ['俄罗斯央行 · 亚历山德罗夫与特辖区', 'https://www.cbr.ru/content/document/file/123668/coins_cbr_2008.pdf#page=31'], ['Aleksandrovskaya Sloboda', 'Александрова слобода'], '特辖区驻地');
  seat('Tsardom of Russia', 1613, 1644, '莫斯科', 37.62, 55.75, europe, whc(545), ['Москва', 'Moskva', 'Moscow']);
  seat('Khanate of Kazan', 1438, 1551, '喀山', 49.11, 55.80, europe, whc(980), ['Qazan', 'Kazan', 'Казань']);
  seat('Teutonic Order', 1309, 1456, '马林堡', 19.03, 54.04, europe,
    ['马尔堡城堡博物馆 · 城堡沿革', 'https://zamek.malbork.pl/en/home/visit/history-of-the-castle/'], ['Marienburg', 'Malbork'], '大团长驻地');
  const florence = ['托斯卡纳大区 · 佛罗伦萨旧宫', 'https://www.visittuscany.com/en/attractions/palazzo-vecchio-in-florence/'];
  seat('Republic of Florence', 1310, 1531, '佛罗伦萨', 11.26, 43.77, europe, florence, ['Firenze', 'Florence'], '政府驻地');
  seat('Grand Duchy of Tuscany', 1569, 1644, '佛罗伦萨', 11.26, 43.77, europe, florence, ['Firenze', 'Florence'], '大公驻地');
  const genoa = ['热那亚总督宫 · 宫殿沿革', 'https://palazzoducale.genova.it/en/il-palazzo/la-storia/'];
  seat('Republic of Genoa', 1339, 1395, '热那亚', 8.93, 44.41, europe, genoa, ['Genova', 'Genoa'], '总督驻地');
  seat('Republic of Genoa', 1528, 1644, '热那亚', 8.93, 44.41, europe, genoa, ['Genova', 'Genoa'], '总督驻地');
  seat('Republic of Ragusa', 1358, 1644, '拉古萨', 18.11, 42.64, europe,
    ['杜布罗夫尼克市政府 · 城邦历史', 'https://www.dubrovnik.hr/uploads/pages/350/Dubrovnik-Management-plan-ENG.pdf#page=14'], ['Ragusa', 'Dubrovnik', '杜布罗夫尼克']);
  seat('Denmark-Norway', 1600, 1644, '哥本哈根', 12.58, 55.68, europe,
    ['《城市史》· 十七世纪的哥本哈根', 'https://doi.org/10.1017/S0963926823000548'], ['København', 'Copenhagen']);
  seat('Swedish Empire', 1634, 1644, '斯德哥尔摩', 18.07, 59.33, europe,
    ['斯德哥尔摩市政府 · 城市沿革', 'https://vaxer.stockholm/siteassets/stockholm-vaxer/tema/stockholms-arkitektur/stockholm-building-ordinance-.pdf#page=21'], ['Stockholm']);
  window.CURATED_WORLD_CAPITALS = capitals;
})();
