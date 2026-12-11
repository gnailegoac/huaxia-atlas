(() => {
  'use strict';

  // Coordinates orient the globe. For an uncertain site they identify the wider
  // region described in the entry. Regions use the atlas's year-end display names.
  const all = [
    {
      year: -3200, title: '乌鲁克的早期文字', regions: ['苏美尔诸城邦'], area: 'westasia', location: [45.64, 31.32],
      detail: '两河流域的记账者把物品和数量刻在泥板上，使仓储与分配有了可以保存、核对的记录。',
      dateNote: '考古材料只能定到约公元前3200年，地图用这个约数代表早期文字形成的时期。',
      source: '大英博物馆 · 两河流域的文字', sourceUrl: 'https://www.britishmuseum.org/sites/default/files/2019-09/Visit_Mesopotamia_KS2b.pdf#page=5',
    },
    {
      year: -221, title: '秦统一六国', regions: ['秦'], area: 'china', location: [108.86, 34.41],
      detail: '秦王嬴政统一六国后称皇帝，下诏统一度量衡。各地征税、交易和工程计量由此有了共同尺度。',
      source: '中国国家博物馆 · 秦铜量', sourceUrl: 'https://en.chnmuseum.cn/collections_577/collection_highlights_608/artifacts_handed___down_from_ancient_times_612/202008/t20200811_246886.html',
    },
    {
      year: -196, title: '罗塞塔石碑上的敕令', regions: ['托勒密王国'], area: 'nile', location: [31.25, 29.85],
      detail: '孟斐斯的祭司颁布敕令，以圣书体、世俗体和希腊文刻写。后世学者借同一段文字的对照释读了古埃及象形文字。',
      source: '大英博物馆 · 罗塞塔石碑', sourceUrl: 'https://britishmuseum.org.cn/exhibition.aspx?id=118',
    },
    {
      year: -27, title: '罗马元首制建立', regions: ['罗马帝国'], area: 'europe', location: [12.49, 41.89],
      detail: '罗马元老院授予屋大维“奥古斯都”称号。元老院继续存在，最高权力则汇集到元首手中。',
      source: '大都会艺术博物馆 · 罗马帝国', sourceUrl: 'https://www.metmuseum.org/essays/the-roman-empire-27-b-c-393-a-d',
    },
    {
      year: 105, title: '蔡伦向朝廷呈报造纸法', regions: ['东汉'], area: 'china', location: [112.63, 34.73],
      detail: '蔡伦在东汉朝廷呈报改进的造纸法。此前已有纸张出土，这次呈报是造纸技术传播史上有明确纪年的一站。',
      source: '佐治亚理工学院造纸博物馆 · 早期造纸', sourceUrl: 'https://paper.gatech.edu/early-papermaking',
    },
    {
      year: 325, title: '尼西亚会议制定信经', regions: ['罗马帝国'], area: 'westasia', location: [29.72, 40.43],
      detail: '来自各地的主教在尼西亚集会，以信经表述圣子与圣父的关系。这次会议成为基督教大公会议的先例。',
      source: '国际神学委员会 · 尼西亚会议', sourceUrl: 'https://www.vatican.va/roman_curia/congregations/cfaith/cti_documents/rc_cti_doc_20250403_1700-nicea_en.html',
    },
    {
      year: 499, title: '阿耶波多写成历算著作', regions: ['笈多王朝'], area: 'southasia', location: [85.16, 25.61],
      detail: '印度学者阿耶波多写下圆周率的近似值，并以地球自转解释星空每日看似绕地旋转的现象。',
      source: '圣安德鲁斯大学数学史档案 · 阿耶波多', sourceUrl: 'https://mathshistory.st-andrews.ac.uk/Biographies/Aryabhata_I/',
    },
    {
      year: 622, title: '希吉拉迁徙', regions: [], area: 'westasia', location: [39.61, 24.47],
      detail: '穆罕默德与追随者从麦加迁往麦地那，在那里建立穆斯林社群。后来的伊斯兰历以这次迁徙之年为元年。',
      source: '大都会艺术博物馆 · 伊斯兰教的起源', sourceUrl: 'https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-one/the-prophet-muhammad-and-the-origins-of-islam',
    },
    {
      year: 762, title: '巴格达建城', regions: ['阿拔斯王朝'], area: 'westasia', location: [44.36, 33.34],
      detail: '哈里发曼苏尔在底格里斯河畔营建“和平城”。这座新都把伊拉克变成阿拔斯王朝政治与文化生活的中心。',
      source: '大都会艺术博物馆 · 阿拔斯时期', sourceUrl: 'https://www.metmuseum.org/essays/the-art-of-the-abbasid-period-750-1258',
    },
    {
      year: 1045, from: 1041, to: 1048, title: '毕昇创制泥活字', regions: ['北宋'], area: 'china', location: [114, 33],
      detail: '毕昇把单字刻在胶泥上，烧硬后排版，拆版便可重新组合。印下一页时，同一批字还能再用。',
      dateNote: '《梦溪笔谈》仅记“庆历中”（1041—1048年）。地图取区间中点，四舍五入为1045年，视图定位北宋境内。',
      source: '《古籍定级标准》· 泥活字', sourceUrl: 'https://zwgk.mct.gov.cn/zfxxgkml/hybz/202012/W020220112567019830164.pdf#page=6',
    },
    {
      year: 1206, title: '成吉思汗建立大蒙古国', regions: ['大蒙古国'], area: 'centralasia', location: [109.7, 48.9],
      detail: '铁木真在斡难河流域的大会上受尊为成吉思汗。统一的草原政权成为随后蒙古势力跨越欧亚的起点。',
      source: '联合国教科文组织 · 蒙古与蒙古国家', sourceUrl: 'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/the%20mongol%20empire%20in%20the%20thirteenth%20and%20fourteenth%20centuries.pdf#page=2',
    },
    {
      year: 1215, title: '英格兰颁行《大宪章》', regions: ['英格兰王国'], area: 'europe', location: [-0.57, 51.44],
      detail: '约翰王在兰尼米德向反叛贵族作出书面让步。宪章对征税和司法的约束，后来成为王权也须遵守法律的重要先例。',
      source: '英国议会 · 《大宪章》', sourceUrl: 'https://www.parliament.uk/magnacarta/',
    },
    {
      year: 1275, from: 1250, to: 1300, title: '东波利尼西亚航海者定居新西兰', regions: [], area: 'oceania', location: [173.5, -41],
      detail: '航海者跨越南太平洋，在新西兰开辟聚落。他们的后代在群岛上形成了毛利文化。',
      dateNote: '考古研究将最早定居放在1250—1300年之间。地图取中点1275年，视图定位新西兰群岛。',
      source: '新西兰百科全书 · 毛利人的到来与定居', sourceUrl: 'https://teara.govt.nz/en/history/page-1',
    },
    {
      year: 1324, title: '曼萨·穆萨朝觐途经开罗', regions: ['马里帝国', '马穆鲁克苏丹国'], area: 'africa', location: [31.26, 30.04],
      detail: '马里君主率朝觐队伍抵达开罗，随行的黄金一度压低当地金价，也让更多人知道西非跨撒哈拉贸易的财富。',
      source: '大都会艺术博物馆 · 跨撒哈拉黄金贸易', sourceUrl: 'https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century',
    },
    {
      year: 1347, title: '黑死病传入西西里岛', regions: ['西西里王国'], area: 'europe', location: [15.55, 38.19],
      detail: '鼠疫随船抵达墨西拿港。从这一年起，大流行在随后数年席卷欧洲多地，造成大规模人口损失。',
      source: '耶鲁大学 · 斯诺登《瘟疫与社会》', sourceUrl: 'https://summerstudy.yale.edu/sites/default/files/snowden_chapter_three.pdf#page=9',
    },
    {
      year: 1405, title: '郑和船队首次下西洋', regions: ['明'], area: 'china', location: [121.26, 31.62],
      detail: '郑和船队在太仓刘家港集结，驶向东南亚和印度洋。此后数次远航扩大了明朝与沿途港口的使节和贸易往来。',
      source: '上海交通大学董浩云航运博物馆 · 郑和远航', sourceUrl: 'https://maritimemuseum.sjtu.edu.cn/info/1021/1831.htm',
    },
    {
      year: 1446, title: '朝鲜颁布《训民正音》', regions: ['朝鲜'], area: 'eastasia', location: [126.98, 37.58],
      detail: '世宗颁布《训民正音》，说明新字母的用法。人们有了一套直接记录朝鲜语语音的文字。',
      source: '联合国教科文组织 · 《训民正音》手稿', sourceUrl: 'https://www.unesco.org/en/memory-world/hunminjeongum-manuscript',
    },
    {
      year: 1453, title: '君士坦丁堡易主', regions: ['奥斯曼帝国'], area: 'europe', location: [28.98, 41.01],
      detail: '穆罕默德二世攻占君士坦丁堡，拜占庭帝国终结。博斯普鲁斯海峡上的这座城市随后成为奥斯曼帝都。',
      source: '大都会艺术博物馆 · 奥斯曼帝国', sourceUrl: 'https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-five/chapter-two/the-ottoman-empire',
    },
    {
      year: 1492, title: '格拉纳达陷落', regions: ['卡斯蒂利亚王冠领'], area: 'europe', location: [-3.59, 37.18],
      detail: '格拉纳达末代苏丹交出都城，领地并入卡斯蒂利亚。伊比利亚半岛最后一个穆斯林王朝由此终结。',
      source: '大都会艺术博物馆 · 纳斯里德王朝', sourceUrl: 'https://www.metmuseum.org/essays/the-art-of-the-nasrid-period-1232-1492',
    },
    {
      year: 1492, title: '哥伦布船队抵达加勒比', regions: [], area: 'northamerica', location: [-74.5, 24],
      detail: '船队在今巴哈马群岛与泰诺人相遇。此后持续的跨大西洋往来带来了殖民征服，也改变了两岸的人口与物种分布。',
      source: '美国国会图书馆 · 哥伦布与泰诺人', sourceUrl: 'https://www.loc.gov/exhibits/exploring-the-early-americas/columbus-and-the-taino.html',
    },
    {
      year: 1521, title: '特诺奇蒂特兰陷落', regions: ['西班牙帝国'], area: 'northamerica', location: [-99.13, 19.43],
      detail: '西班牙人与特拉斯卡拉等地的原住民盟军攻下墨西加都城。阿兹特克三城同盟瓦解，西班牙在墨西哥中部建立殖民统治。',
      source: '俄亥俄州立大学 · 特诺奇蒂特兰陷落', sourceUrl: 'https://origins.osu.edu/milestones/fall-tenochtitlan',
    },
    {
      year: 1610, title: '伽利略发表《星际信使》', regions: ['威尼斯共和国'], area: 'europe', location: [12.34, 45.44],
      detail: '伽利略在威尼斯出版望远镜观测报告，记述四颗绕木星运行的卫星，为天体也能绕地球以外的中心运行提供了观测证据。',
      source: '伽利略博物馆 · 《星际信使》', sourceUrl: 'https://catalogue.museogalileo.it/object/GalileoGalileiSidereusNunciusFacsimile.html',
    },
  ];

  const byYear = new Map();
  for (const event of all) {
    if (!byYear.has(event.year)) byYear.set(event.year, []);
    byYear.get(event.year).push(event);
  }
  window.ATLAS_CIVILIZATION_EVENTS = {all, atYear: year => byYear.get(year) || []};
})();
