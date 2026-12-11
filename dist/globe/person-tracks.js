// A reference shares the original map node, including its date and location.
window.ATLAS_PERSON_TRACKS = [
  {id:'aristotle', name:'亚里士多德', nodes:[
    {id:'aristotle-assos', year:-347, area:'westasia', location:[26.34,39.49], place:'阿索斯',
      title:'亚里士多德离开雅典，前往阿索斯', detail:'柏拉图去世后，亚里士多德离开自己求学多年的学园，来到小亚细亚西北岸的阿索斯，继续研究和讲学。',
      source:'斯坦福哲学百科全书 · 亚里士多德', sourceUrl:'https://plato.stanford.edu/entries/aristotle/'},
    {id:'aristotle-lyceum', place:'雅典 · 吕克昂学园', chronicleTitle:'亚里士多德创办吕克昂学园'},
  ]},
  {id:'hannibal', name:'汉尼拔', nodes:[
    {ref:'saguntum-falls'}, {ref:'cannae'}, {ref:'zama'},
  ]},
  {id:'chen-sheng', name:'陈胜', nodes:[
    {ref:'dazexiang-uprising'}, {ref:'chen-sheng-king'}, {ref:'chen-sheng-death'},
  ]},
  {id:'brahmagupta', name:'婆罗摩笈多', nodes:[
    {id:'brahmagupta-zero', place:'毗罗摩罗', chronicleTitle:'婆罗摩笈多写下零与负数的运算规则'},
  ]},
  {id:'xuanzang', name:'玄奘', nodes:[
    {id:'xuanzang-nalanda', year:631, area:'southasia', location:[85.44,25.14], place:'那烂陀寺',
      title:'玄奘在那烂陀寺拜戒贤为师', detail:'玄奘抵达摩揭陀，在那烂陀寺向戒贤学习瑜伽行派的经典。这段求学生涯成为他归国后讲授和翻译佛典的基础。',
      dateNote:'此处依贞观五年入寺的纪年。玄奘在寺中学习了数年。',
      source:'中国驻印度大使馆 · 圣地寻佛', sourceUrl:'https://in.china-embassy.gov.cn/ssygd/chunchaochao/200608/t20060803_2358324.htm'},
    {id:'xuanzang-return', place:'长安', chronicleTitle:'玄奘携梵本佛典回到长安'},
    {id:'xuanzang-pagoda', year:652, area:'china', location:[108.964,34.219], place:'长安 · 大慈恩寺',
      title:'玄奘请建慈恩寺塔', detail:'为珍藏从印度带回的梵本经卷和佛像，玄奘奏请在大慈恩寺建塔，获唐高宗准许。此塔后来以大雁塔之名流传。',
      source:'国父纪念馆陕西文物参访报告 · 大雁塔', sourceUrl:'https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/files/202302/7e0ce6bd-68bd-4247-851e-0b7ec8873bd1.pdf#page=20'},
  ]},
  {id:'lady-six-sky', name:'六天夫人', nodes:[
    {id:'six-sky-arrival', year:682, area:'northamerica', location:[-89.261,17.134], place:'萨阿尔（今纳兰霍遗址）',
      title:'六天夫人抵达萨阿尔', detail:'这位玛雅王室女性来到今危地马拉的萨阿尔，与当地王室结成联盟。后来，她在儿子年幼时执掌政事。',
      source:'古代文化研究所《PARI期刊》· 玛雅碑铭年表', sourceUrl:'https://www.mesoweb.com/pari/publications/journal/2104/Carter-MacLeod.s.pdf#page=13'},
    {id:'six-sky-calendar', year:702, area:'northamerica', location:[-89.261,17.134], place:'萨阿尔（今纳兰霍遗址）',
      title:'六天夫人主持玛雅历法仪式', detail:'萨阿尔第24号石碑把一个历法周期中点的仪式记在六天夫人名下。碑上的形象和铭文保留了她在王室礼仪中行使权力的证据。',
      source:'帕伦克圆桌会议论文集 · 纳兰霍王朝史', sourceUrl:'https://www.mesoweb.com/pari/publications/RT07/DynasticNaranjo-OCR.pdf#page=11'},
  ]},
  {id:'wu-zetian', name:'武则天', nodes:[
    {id:'wu-zetian-accession', place:'洛阳', chronicleTitle:'武则天在洛阳称帝'},
    {id:'wu-zetian-songshan', year:696, area:'china', location:[113.041,34.511], place:'嵩山 · 峻极峰',
      title:'武则天登嵩山封禅', detail:'武则天从洛阳赴嵩山举行封禅大典。嵩阳县随之改名登封，阳城县改名告成，地名保存了这次典礼的印记。',
      source:'登封市人民政府 · 武则天登嵩山封神岳', sourceUrl:'https://www.dengfeng.gov.cn/fcwh/5265883.jhtml'},
  ]},
  {id:'hildegard', name:'宾根的希尔德加德', nodes:[
    {id:'hildegard-rupertsberg', year:1150, area:'europe', location:[7.889,49.966], place:'宾根 · 鲁佩茨山',
      title:'希尔德加德率修女迁入鲁佩茨山', detail:'她带领修女在纳厄河畔另建团体，亲自管理修院。这里成为她写作、作曲和通信的中心。',
      dateNote:'宾根地方史将迁居置于1147至1151年之间，修院年表记为1150年。',
      source:'宾根市 · 鲁佩茨山修院遗址', sourceUrl:'https://www.bingen.de/en/hildegard/searching-for-traces/the-rupertsberg'},
    {id:'hildegard-eibingen', year:1165, area:'europe', location:[7.928,49.986], place:'艾宾根',
      title:'希尔德加德在莱茵河对岸另设修院', detail:'随着修女团体扩大，她在艾宾根取得一所空置的修院并加以修复。今日当地堂区教堂位于这处中世纪修院的旧址上。',
      source:'宾根市 · 艾宾根圣希尔德加德堂', sourceUrl:'https://www.bingen.de/en/hildegard/searching-for-traces/catholic-parish-church'},
  ]},
  {id:'mansa-musa', name:'曼萨·穆萨', nodes:[
    {id:'musa-cairo', place:'开罗', chronicleTitle:'曼萨·穆萨朝觐途经开罗'},
    {id:'musa-mecca', year:1324, area:'westasia', location:[39.826,21.422], place:'麦加',
      title:'马里君主穆萨抵达麦加朝觐', detail:'穆萨率随行者从开罗继续前往麦加朝觐。这次远行也让西非马里宫廷同埃及和阿拉伯半岛的联系更为人所知。',
      source:'美国西北大学 · 穆萨朝觐麦加', sourceUrl:'https://caravans.library.northwestern.edu/tour/mansa-musas-hajj-to-mecca/'},
  ]},
  {id:'ibn-battuta', name:'伊本·白图泰', nodes:[
    {id:'battuta-tangier', year:1325, area:'africa', location:[-5.81,35.79], place:'丹吉尔',
      title:'伊本·白图泰离开丹吉尔前往朝觐', detail:'他独自离开摩洛哥的家乡，沿北非向东出发。原本以麦加为目的地的朝觐，后来发展为横跨多个地区的旅行。',
      source:'加州大学伯克利分校 · 伊本·白图泰行程', sourceUrl:'https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey'},
    {id:'battuta-mecca', year:1326, area:'westasia', location:[39.826,21.422], place:'麦加',
      title:'伊本·白图泰完成首次麦加朝觐', detail:'经过叙利亚和麦地那，他抵达麦加参加朝觐，随后随商旅前往伊拉克。',
      source:'加州大学伯克利分校 · 伊本·白图泰行程', sourceUrl:'https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey'},
    {id:'battuta-delhi', year:1334, area:'southasia', location:[77.21,28.52], place:'德里',
      title:'伊本·白图泰在德里出任法官', detail:'他进入德里苏丹穆罕默德·本·图格鲁克的宫廷，受任为法官，在当地生活多年。',
      dateNote:'印度段行程的纪年有不同推算，地图采用约1334年。',
      locationNote:'标记位于中世纪德里城群，具体任职处所未详。',
      source:'加州大学伯克利分校 · 伊本·白图泰在德里', sourceUrl:'https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/delhi-capital-muslim-india-1334-1341'},
  ]},
  {id:'zheng-he', name:'郑和', nodes:[
    {id:'zheng-he-liujiagang', place:'太仓 · 刘家港', chronicleTitle:'郑和船队首次下西洋'},
    {id:'zheng-he-changle', year:1431, area:'china', location:[119.514,25.965], place:'长乐 · 南山天妃宫',
      title:'郑和与同僚在长乐立航海纪事碑', detail:'第七次出使期间，郑和、王景弘等在长乐候风时立《天妃灵应之记》碑。碑文记下历次远航及船队在福建驻泊的经过。',
      source:'福州市人民政府 · 郑和碑', sourceUrl:'https://www.fuzhou.gov.cn/zgfzzt/zjrc/mdfc/lswh/201405/t20140516_129397.htm'},
  ]},
  {id:'joan-of-arc', name:'贞德', nodes:[
    {ref:'orleans-relieved'},
    {id:'joan-reims', year:1429, area:'europe', location:[4.033,49.253], place:'兰斯主教座堂',
      title:'贞德在兰斯见证查理七世加冕', detail:'奥尔良解围后，贞德随王太子抵达兰斯。7月，查理在这座传统的加冕教堂受膏加冕，加强了他对法国王位的主张。',
      source:'鲁昂旅游局 · 贞德的足迹', sourceUrl:'https://en.visiterouen.com/heritages/history/on-the-steps-of-joan-of-arc/'},
    {id:'joan-rouen', year:1431, area:'europe', location:[1.088,49.443], place:'鲁昂 · 老市场广场',
      title:'贞德在鲁昂受审后遇难', detail:'被俘的贞德在鲁昂受审，被判处火刑，在老市场广场遇难。二十多年后，复审推翻了原判。',
      source:'鲁昂旅游局 · 贞德的足迹', sourceUrl:'https://en.visiterouen.com/heritages/history/on-the-steps-of-joan-of-arc/'},
  ]},
  {id:'babur', name:'巴布尔', nodes:[
    {ref:'panipat-babur'}, {ref:'khanua'}, {ref:'ghaghra'},
  ]},
  {id:'atahualpa', name:'阿塔瓦尔帕', nodes:[
    {id:'atahualpa-capture', place:'卡哈马卡', chronicleTitle:'阿塔瓦尔帕在卡哈马卡被俘'},
    {id:'atahualpa-death', year:1533, area:'andes', location:[-78.51,-7.16], place:'卡哈马卡',
      title:'阿塔瓦尔帕在卡哈马卡被处死', detail:'西班牙人收取赎金后，仍在拘押地处死了阿塔瓦尔帕。印加王位的争夺和安第斯各地的抵抗仍在继续。',
      source:'史密森尼美国印第安人国家博物馆 · 阿塔瓦尔帕的处决', sourceUrl:'https://americanindian.si.edu/nk360/inka-innovacion/pdf/SQ1-History-Timeline-Invasion-Execution-SPANISH.pdf#page=1'},
  ]},
  {id:'matteo-ricci', name:'利玛窦', nodes:[
    {id:'ricci-zhaoqing', year:1583, area:'china', location:[112.47,23.05], place:'肇庆府城',
      title:'利玛窦在肇庆获准定居', detail:'利玛窦与罗明坚获准在肇庆居住。他在广东开始同中国士人长期往来，学习用中文介绍欧洲的知识与宗教。',
      source:'波士顿学院耶稣会文献库 · 利玛窦在中国', sourceUrl:'https://jesuitonlinebibliography.bc.edu/catalog/7849'},
    {id:'ricci-xu-elements', place:'北京', chronicleTitle:'徐光启与利玛窦刊行《几何原本》前六卷'},
  ]},
  {id:'xu-guangqi', name:'徐光启', nodes:[
    {ref:'ricci-xu-elements'},
    {id:'xu-guangqi-tianjin', year:1613, area:'china', location:[117.43,38.91], place:'天津卫一带',
      title:'徐光启在天津开始农事试验', detail:'他在天津购地进行农事试验，观察北方田地的耕作和施肥条件。此后的试验和笔记也为编写《农政全书》积累了材料。',
      locationNote:'标记取今天津小站一带，表示相关垦田地区。',
      source:'中央纪委国家监委网站 · 中西文化会通先驱徐光启的一生', sourceUrl:'https://m.ccdi.gov.cn/content/49/9f/18667.html'},
  ]},
  {id:'galileo', name:'伽利略', nodes:[
    {id:'galileo-telescope', year:1609, area:'europe', location:[12.338,45.434], place:'威尼斯',
      title:'伽利略向威尼斯当局演示望远镜', detail:'他将改良的望远镜展示给威尼斯执政者。随后，他继续提高放大能力，把仪器用于对月球和行星的系统观测。',
      source:'莱斯大学伽利略计划 · 望远镜', sourceUrl:'https://galileo.library.rice.edu/sci/instruments/telescope.html'},
    {id:'galileo-jupiter', year:1610, area:'europe', location:[11.88,45.4], place:'帕多瓦',
      title:'伽利略在帕多瓦辨认出木星的四颗卫星', detail:'连续数夜的观测显示，木星旁的小光点不断改变相对位置，却始终伴随木星运行。他随后把这项发现写进《星际信使》。',
      source:'伽利略博物馆 · 《星际信使》与帕多瓦的观测', sourceUrl:'https://catalogue.museogalileo.it/object/GalileoGalileiSidereusNunciusFacsimile.html'},
    {id:'galileo-trial', year:1633, area:'europe', location:[12.48,41.90], place:'罗马',
      title:'伽利略在罗马受审', detail:'罗马宗教裁判所就《关于托勒密和哥白尼两大世界体系的对话》审判伽利略，要求他放弃对地动说的支持。',
      source:'伽利略博物馆 · 伽利略的审判', sourceUrl:'https://catalogue.museogalileo.it/multimedia/GalileosTrialBis.html'},
  ]},
  {
    id: 'liu-bang', name: '刘邦', nodes: [
      {ref: 'hongmen-banquet'},
      {ref: 'chu-han-pengcheng'},
      {ref: 'chu-han-gaixia'},
      {
        id: 'liu-bang-accession', place: '氾水之阳',
        chronicleTitle: '刘邦称帝，汉廷实行郡国并行',
      },
    ],
  },
  {
    id: 'xiang-yu', name: '项羽', nodes: [
      {ref: 'hongmen-banquet'},
      {ref: 'chu-han-pengcheng'},
      {ref: 'chu-han-gaixia'},
    ],
  },
  {
    id: 'zhang-qian', name: '张骞', nodes: [
      {
        id: 'zhang-qian-departure', place: '汉长安城',
        chronicleTitle: '张骞从长安首次出使西域',
      },
      {
        id: 'zhang-qian-yuezhi', year: -129, place: '大月氏 · 阿姆河流域', area: 'centralasia', location: [67.1, 37.33],
        title: '张骞抵达大月氏',
        detail: '张骞脱离匈奴后经大宛、康居前往大月氏，希望促成与汉朝结盟。他在阿姆河流域停留，其见闻成为汉廷了解中亚的重要依据。',
        dateNote: '不同史家据在途年数推算，地图取约前129年代表抵达大月氏的时间。',
        locationNote: '《史记》记大月氏王庭在妫水（今阿姆河）以北。地图取北岸一带，具体会见地点未详。',
        source: '《丝绸之路》学刊 · 张骞到达大月氏的年代', sourceUrl: 'https://edspace.american.edu/silkroadjournal/wp-content/uploads/sites/984/2017/09/Alexander-the-Great.pdf#page=3',
      },
      {
        id: 'zhang-qian-report', year: -126, place: '汉长安城', area: 'china', location: [108.86, 34.35],
        title: '张骞返抵长安报告西域见闻',
        detail: '离开汉廷十余年后，张骞回到长安，报告大宛、康居、大月氏和大夏等地的见闻，其行程进入汉朝朝廷的记录。',
        source: '西北大学席会东 · 古都西安与丝绸之路', sourceUrl: 'https://www.maritimesilkroad.org.hk/cmsfiles/Cultural%20Tour/Xi%27an/%E8%A5%BF%E5%8C%97%E5%A4%A7%E5%AD%A6%E5%B8%AD%E4%BC%9A%E4%B8%9C_%E5%8F%A4%E9%83%BD%E8%A5%BF%E5%AE%89%E4%B8%8E%E4%B8%9D%E7%BB%B8%E4%B9%8B%E8%B7%AF.pdf#page=64',
      },
    ],
  },
  {
    id: 'cao-cao', name: '曹操', nodes: [
      {
        id: 'cao-cao-xu', place: '许县一带',
        chronicleTitle: '曹操在许下推行屯田',
      },
      {ref: 'changban-liu-bei'},
      {ref: 'red-cliffs-alliance'},
    ],
  },
  {
    id: 'liu-bei', name: '刘备', nodes: [
      {ref: 'changban-liu-bei'},
      {ref: 'red-cliffs-alliance'},
      {
        id: 'liu-bei-chengdu', year: 221, place: '成都', area: 'china', location: [104.07, 30.68],
        title: '刘备在成都即皇帝位',
        detail: '汉献帝禅位于曹丕后，刘备在成都武担之南即位，沿用汉国号，改元章武。史家通常将此政权称为蜀汉。',
        locationNote: '《先主传》记载在武担之南即位，地图标记今成都市区。',
        source: '陈寿《三国志》· 先主传', sourceUrl: 'https://zh.wikisource.org/zh-hans/三國志/卷32',
      },
    ],
  },
  {
    id: 'ganjin', name: '鉴真', nodes: [
      {
        id: 'ganjin-akime', year: 754, place: '萨摩秋目浦', area: 'eastasia', location: [130.2, 31.36],
        title: '鉴真一行抵达日本九州',
        detail: '多次渡海未果后，鉴真在第六次航行中抵达九州萨摩秋目浦。当地记为天平胜宝五年十二月二十日，换算西历是754年1月。',
        source: '日本南萨摩市 · 鉴真登陆地秋目浦', sourceUrl: 'https://www.city.minamisatsuma.lg.jp/living/event/gannjinn/e045089.html',
      },
      {
        id: 'ganjin-toshodaiji', year: 759, place: '平城京 · 唐招提寺', area: 'eastasia', location: [135.785, 34.676],
        title: '鉴真在奈良创建唐招提寺',
        detail: '鉴真在东大寺传戒数年后，获得新田部亲王旧宅，在此设立学习戒律的道场。唐招提寺由此奠基。',
        source: '唐招提寺 · 寺院沿革', sourceUrl: 'https://www.toshodaiji.jp/s/about-j.html',
      },
    ],
  },
  {
    id: 'du-fu', name: '杜甫', nodes: [
      {
        id: 'du-fu-chengdu', year: 760, place: '成都浣花溪', area: 'china', location: [104.03, 30.66],
        title: '杜甫在成都浣花溪畔营建草堂',
        detail: '流寓成都后，杜甫在亲友资助下于城西浣花溪畔营建草堂。这里成为他此后数年生活和写诗的居所。',
        source: '人民日报海外版 · 杜甫草堂博物馆', sourceUrl: 'https://paper.people.com.cn/rmrbhwb/html/2017-01/10/content_1742243.htm',
      },
      {
        id: 'du-fu-kuizhou', year: 767, place: '夔州', area: 'china', location: [109.53, 31.04],
        title: '杜甫在夔州写下《登高》',
        detail: '杜甫沿长江东下后在夔州停留。重阳前后所作的《登高》把峡江秋景与长年漂泊的身世并置，成为他晚年律诗的代表作。',
        locationNote: '夔州治所在今重庆奉节附近，诗中登临的具体地点尚难确定。',
        source: '燕山大学 · 杜甫作品的时间与地点', sourceUrl: 'https://jxyj.ysu.edu.cn/article/doi/10.27048/j.issn.1005-4634.2026.05.08?viewType=HTML',
      },
    ],
  },
  {
    id: 'murasaki-shikibu', name: '紫式部', nodes: [
      {
        id: 'murasaki-echizen', year: 996, place: '越前国府一带', area: 'eastasia', location: [136.168, 35.903],
        title: '紫式部随父亲赴越前',
        detail: '藤原为时获任越前守，女儿随他从平安京迁至越前国府。她在越前的生活及往返间所见的景物留下了和歌记录。',
        locationNote: '今福井县越前市为国府所在地，国司馆及紫式部住处的确址未明。',
        source: '越前市 · 紫式部与越前国府', sourceUrl: 'https://www.city.echizen.lg.jp/office/030/011/konomachigaiine.html',
      },
      {
        id: 'murasaki-genji', place: '平安京',
        chronicleTitle: '日本宫廷日记提到《源氏物语》',
      },
    ],
  },
  {
    id: 'wang-anshi', name: '王安石', nodes: [
      {
        id: 'wang-anshi-yinxian', year: 1047, place: '明州鄞县', area: 'china', location: [121.55, 29.87],
        title: '王安石出任鄞县知县',
        detail: '王安石到明州鄞县任职，整治水利、关注农贷与地方教育。在地方经办财政和农事的经验先于他在朝廷主持变法。',
        source: '《宁波日报》· 王安石治鄞', sourceUrl: 'https://www.cnnb.com.cn/ll/system/2020/04/16/030144670.shtml',
      },
      {
        id: 'wang-anshi-reforms', place: '东京开封府',
        chronicleTitle: '王安石主持熙宁变法',
      },
    ],
  },
  {
    id: 'su-shi', name: '苏轼', nodes: [
      {
        id: 'su-shi-chibi', year: 1082, place: '黄州赤鼻矶', area: 'china', location: [114.87, 30.45],
        title: '苏轼在黄州写作前后《赤壁赋》',
        detail: '谪居黄州期间，苏轼两度泛舟城外赤鼻矶，写成前后两篇《赤壁赋》。赋中的江月、古战与身世之感，此后被画家反复描绘。',
        source: '故宫博物院 · 缂丝仇英后赤壁赋图卷', sourceUrl: 'https://www.dpm.org.cn/collection/embroider/229989.html',
      },
      {
        id: 'su-shi-danzhou', year: 1097, place: '昌化军', area: 'china', location: [109.35, 19.74],
        title: '苏轼渡海到儋州',
        detail: '苏轼再度被贬，从惠州出发渡过琼州海峡，抵达昌化军。在海南写作、讲学和交友的经历留下了当地的东坡书院传统。',
        source: '中央纪委国家监委 · 儋州东坡书院', sourceUrl: 'https://www.ccdi.gov.cn/toutiao/201801/t20180119_162132.html',
      },
    ],
  },
  {
    id: 'minamoto-yoshitsune', name: '源义经', nodes: [
      {ref: 'genpei-ichinotani'},
      {ref: 'genpei-yashima'},
      {ref: 'genpei-dannoura'},
    ],
  },
  {
    id: 'yue-fei', name: '岳飞', nodes: [
      {ref: 'yue-fei-yancheng'},
      {
        id: 'yue-fei-linan', year: 1142, place: '临安', area: 'china', location: [120.17, 30.25],
        title: '岳飞在临安遇害',
        detail: '岳飞被解除兵权后入狱，死于临安大理寺狱。二十年后，宋孝宗为他恢复官职，岳飞随后被改葬西湖畔。',
        locationNote: '史载在临安大理寺狱遇害，地图定位今杭州市区。',
        source: '西安市纪委 · 岳飞生平', sourceUrl: 'https://xian.qinfeng.gov.cn/info/1048/20683.htm',
      },
    ],
  },
  {
    id: 'king-sejong', name: '朝鲜世宗', nodes: [
      {
        id: 'sejong-accession', year: 1418, place: '汉城景福宫勤政殿', area: 'eastasia', location: [126.977, 37.578],
        title: '世宗在景福宫勤政殿即位',
        detail: '太宗让位后，世宗在勤政殿接受百官朝贺。朝鲜王朝此后在历法、印刷和文字等领域开展多项编纂与研究。',
        source: '韩国国史编纂委员会 · 《世宗实录》即位诏', sourceUrl: 'https://sillok.history.go.kr/popup/print.do?gubun=chn&id=kda_10008011_001',
      },
      {
        id: 'sejong-hunminjeongeum', place: '汉城',
        chronicleTitle: '朝鲜颁布《训民正音》',
      },
    ],
  },
  {
    id: 'le-loi', name: '黎利', nodes: [
      {ref: 'le-loi-lam-son'},
      {ref: 'lam-son-dong-quan'},
      {
        id: 'le-loi-accession', year: 1428, place: '东都升龙', area: 'eastasia', location: [105.84, 21.04],
        title: '黎利即位，建立后黎朝',
        detail: '明军撤离后，黎利即皇帝位，恢复大越国号，以东都为都。十年蓝山起义由此转入新王朝的建政时期。',
        source: '越南国家历史博物馆 · 升龙城的沿革', sourceUrl: 'https://baotanglichsu.vn/vi/Articles/3096/11314/quy-mo-thanh-thang-long.html',
      },
    ],
  },
  {
    id: 'li-shizhen', name: '李时珍', nodes: [
      {
        id: 'li-shizhen-bencao', year: 1578, place: '蕲州', area: 'china', location: [115.342, 30.07],
        title: '李时珍完成《本草纲目》书稿',
        detail: '经过多年编纂、辨名和校订，李时珍完成《本草纲目》书稿。他此后继续寻求刊行，南京初刻本在他身后问世。',
        locationNote: '以其在蕲州雨湖畔的长期居所表示编书活动，定稿当天的屋址无从确证。',
        source: '《人民周刊》· 李时珍与本草学', sourceUrl: 'https://paper.people.com.cn/rmzk/html/2019-07/17/content_1936705.htm',
      },
      {
        id: 'li-shizhen-taicang', year: 1580, place: '太仓', area: 'china', location: [121.1, 31.45],
        title: '李时珍携《本草纲目》书稿拜访王世贞',
        detail: '李时珍来到太仓拜访王世贞，希望借这位文坛名家的声望帮助药书流传。王世贞后来撰序，这篇序文收入了刊本。',
        source: '中国江苏网 · 金陵本《本草纲目》问世记', sourceUrl: 'https://jsnews.jschina.com.cn/zt2017/docs/201801/t20180105_1320871.shtml',
      },
    ],
  },
  {
    id: 'ramesses-ii', name: '拉美西斯二世', nodes: [
      {ref: 'qadesh-ramesses'},
      {ref: 'pi-ramesses-treaty'},
      {
        id: 'ramesses-royal-marriage', year: -1245, place: '皮拉美西斯', area: 'nile', location: [31.83, 30.8],
        title: '拉美西斯二世迎娶赫梯公主',
        detail: '赫梯国王哈图西里三世的女儿抵达埃及王都与法老成婚，使两国王室建立姻亲关系。纪念这场婚姻的铭文后来出现在埃及多处神庙。',
        dateNote: '文献系于拉美西斯二世在位第三十四年，折合约公元前1245年。',
        source: '彼得·布兰德 · 《拉美西斯二世》', sourceUrl: 'https://www.jstor.org/stable/jj.890651',
      },
    ],
  },
  {
    id: 'alexander-iii', name: '亚历山大大帝', nodes: [
      {ref: 'alexander-granicus'},
      {ref: 'alexander-issus'},
      {
        id: 'alexander-founds-alexandria', year: -331, place: '亚历山大里亚', area: 'nile', location: [29.9, 31.2],
        title: '亚历山大在埃及地中海岸选址建城',
        detail: '亚历山大在尼罗河三角洲以西规划新港城。托勒密时代，这座以他命名的城市成为埃及王都和地中海重要的学术中心。',
        source: '大都会艺术博物馆 · 《帕加马与古代希腊化诸王国》年表', sourceUrl: 'https://resources.metmuseum.org/resources/metpublications/pdf/Pergamon_and_the_Hellenistic_Kingdoms_of_the_Ancient_World.pdf#page=19',
      },
      {ref: 'alexander-gaugamela'},
      {ref: 'alexander-persepolis'},
      {
        id: 'alexander-babylon-death', place: '巴比伦',
        chronicleTitle: '亚历山大去世，希腊化时代展开',
      },
    ],
  },
  {
    id: 'cleopatra-vii', name: '克娄巴特拉七世', nodes: [
      {
        id: 'cleopatra-tarsus', year: -41, place: '塔尔苏斯', area: 'westasia', location: [34.89, 36.92],
        title: '克娄巴特拉在塔尔苏斯会见安东尼',
        detail: '埃及女王应召前往奇里乞亚，与罗马统帅安东尼会面。此后两人逐渐形成长期的政治联盟。',
        source: '华威大学古典学系 · 克娄巴特拉时代史料指南', sourceUrl: 'https://warwick.ac.uk/fac/arts/classics/warwickclassicsnetwork/stoa/anchist/gcse/cleopatra/teachersguide/',
      },
      {ref: 'actium-engagement'},
      {ref: 'octavian-alexandria'},
    ],
  },
  {
    id: 'octavian-augustus', name: '屋大维（奥古斯都）', nodes: [
      {ref: 'rome-declares-cleopatra'},
      {ref: 'actium-engagement'},
      {ref: 'octavian-alexandria'},
      {
        id: 'augustus-principate', place: '罗马',
        chronicleTitle: '罗马元首制建立',
      },
    ],
  },
  {
    id: 'belisarius', name: '贝利撒留', nodes: [
      {ref: 'belisarius-africa-expedition'},
      {ref: 'belisarius-carthage'},
      {ref: 'vandal-triumph'},
      {
        id: 'belisarius-ravenna', year: 540, place: '拉韦纳', area: 'europe', location: [12.2, 44.42],
        title: '贝利撒留进入东哥特王都拉韦纳',
        detail: '东哥特国王维提吉斯在拉韦纳失去政权。贝利撒留将他带回君士坦丁堡，意大利其他地区的争夺仍在继续。',
        source: '《克拉科夫古典学刊》· 普罗科皮乌斯的哥特战争纪年', sourceUrl: 'https://journals.akademicka.pl/cc/article/download/5504/5120#page=52',
      },
    ],
  },
  {
    id: 'justinian-i', name: '查士丁尼一世', nodes: [
      {ref: 'vandal-triumph'},
      {
        id: 'justinian-code', place: '君士坦丁堡',
        chronicleTitle: '查士丁尼颁行修订后的《法典》',
      },
      {
        id: 'justinian-hagia-sophia', place: '君士坦丁堡 · 圣索菲亚大教堂',
        chronicleTitle: '君士坦丁堡圣索菲亚大教堂启用',
      },
    ],
  },
  {
    id: 'william-the-conqueror', name: '征服者威廉', nodes: [
      {ref: 'william-pevensey'},
      {ref: 'william-hastings'},
      {ref: 'william-westminster'},
    ],
  },
  {
    id: 'saladin', name: '萨拉丁', nodes: [
      {ref: 'saladin-hattin'},
      {ref: 'saladin-jerusalem'},
      {
        id: 'saladin-damascus-death', year: 1193, place: '大马士革', area: 'westasia', location: [36.306, 33.512],
        title: '萨拉丁在大马士革去世',
        detail: '与十字军休战后，萨拉丁返回大马士革，次年在此去世。此后阿尤布家族的不同支系分别控制埃及和叙利亚各地。',
        source: '伊斯兰艺术虚拟博物馆 · 大马士革', sourceUrl: 'https://www.islam.museum/en/place/damascus/',
      },
    ],
  },
  {
    id: 'henry-vii-tudor', name: '亨利七世', nodes: [
      {ref: 'battle-bosworth'},
      {
        id: 'henry-vii-coronation', year: 1485, place: '威斯敏斯特教堂', area: 'europe', location: [-0.1275, 51.499],
        title: '亨利七世在威斯敏斯特加冕',
        detail: '博斯沃思胜利后，亨利在十月举行加冕典礼。次年他与约克的伊丽莎白成婚，将两个王族的血统联系在一起。',
        source: '威斯敏斯特教堂 · 亨利七世与约克的伊丽莎白', sourceUrl: 'https://www.westminster-abbey.org/abbey-commemorations/royals/henry-vii-and-elizabeth-of-york',
      },
      {ref: 'battle-stoke-field'},
    ],
  },
  {
    id: 'mehmed-ii', name: '穆罕默德二世', nodes: [
      {
        id: 'mehmed-edirne', year: 1451, place: '埃迪尔内', area: 'europe', location: [26.56, 41.68],
        title: '穆罕默德二世在埃迪尔内再次即位',
        detail: '父亲穆拉德二世去世后，穆罕默德回到埃迪尔内，在少年时期短暂在位之后再次成为奥斯曼苏丹。',
        source: '伊斯坦布尔法提赫区 · 穆罕默德二世生平', sourceUrl: 'https://www.fatih.bel.tr/tr/main/read/dosyalar?file=f57f6dc4a46346b792b31deeae5c07b0.pdf#page=2',
      },
      {ref: 'conquest-constantinople'},
    ],
  },
  {
    id: 'michelangelo-buonarroti', name: '米开朗琪罗', nodes: [
      {
        id: 'michelangelo-david', year: 1504, place: '佛罗伦萨', area: 'europe', location: [11.255, 43.771],
        title: '米开朗琪罗完成《大卫》雕像',
        detail: '这件原为主教座堂工程而作的大理石雕像于九月在市政宫前公开展示。它很快成为佛罗伦萨共和国的重要象征。',
        source: '佛罗伦萨学院美术馆 · 米开朗琪罗的《大卫》', sourceUrl: 'https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/',
      },
      {
        id: 'michelangelo-sistine', year: 1512, place: '罗马 · 西斯廷礼拜堂', area: 'europe', location: [12.454, 41.903],
        title: '米开朗琪罗完成西斯廷礼拜堂天顶画',
        detail: '在罗马工作数年后，他完成包括《创世记》场景在内的天顶壁画。十一月，教宗儒略二世在完工的礼拜堂主持弥撒。',
        source: '梵蒂冈博物馆 · 西斯廷礼拜堂沿革', sourceUrl: 'https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/storia-cappella-sistina.html',
      },
    ],
  },
  {
    id: 'martin-luther', name: '马丁·路德', nodes: [
      {
        id: 'luther-wittenberg', place: '维滕贝格',
        chronicleTitle: '路德提出《九十五条论纲》',
      },
      {
        id: 'luther-worms', year: 1521, place: '沃尔姆斯', area: 'europe', location: [8.36, 49.63],
        title: '路德在沃尔姆斯帝国会议上为著作辩护',
        detail: '路德应召在查理五世面前回答质问，坚持自己的主要主张。他离开沃尔姆斯后受到萨克森选侯的保护。',
        source: '美国国会图书馆 · 路德在帝国会议之后', sourceUrl: 'https://guides.loc.gov/martin-luther-priest-heretic-outlaw/luther-the-outlaw',
      },
      {
        id: 'luther-wartburg', year: 1522, place: '瓦尔特堡', area: 'europe', location: [10.306, 50.966],
        title: '路德在瓦尔特堡完成《新约》德译初稿',
        detail: '路德在避居期间从希腊语翻译《新约》。初稿完成后经过修订，同年在维滕贝格刊行，使更多德语读者能够直接阅读经文。',
        source: '德国基督教会 · 路德的圣经翻译', sourceUrl: 'https://www.ekd.de/themen/gottesdienst-und-migration/martin-luthers-bibeluebersetzung-71551.htm',
      },
    ],
  },
  {
    id: 'johannes-kepler', name: '约翰内斯·开普勒', nodes: [
      {
        id: 'kepler-prague', place: '布拉格',
        chronicleTitle: '开普勒用椭圆解释火星轨道',
      },
      {
        id: 'kepler-linz', year: 1619, place: '林茨', area: 'europe', location: [14.285, 48.306],
        title: '开普勒在林茨出版《世界的和谐》',
        detail: '他在书中发表行星运动第三定律，将行星的公转周期与轨道大小联系起来。过去分别研究的多条行星轨道由此可以作定量比较。',
        source: '美国国家大气研究中心高空观测台 · 开普勒', sourceUrl: 'https://www2.hao.ucar.edu/education/scientists/johannes-kepler-1571-1630',
      },
    ],
  },
  {
    id: 'elizabeth-i-england', name: '伊丽莎白一世', nodes: [
      {
        id: 'elizabeth-westminster', year: 1559, place: '威斯敏斯特教堂', area: 'europe', location: [-0.1275, 51.499],
        title: '伊丽莎白一世在威斯敏斯特加冕',
        detail: '玛丽一世去世后，伊丽莎白继承英格兰王位，次年一月在威斯敏斯特加冕。她统治下的英格兰随后重新确立新教教会制度。',
        source: '威斯敏斯特教堂 · 伊丽莎白一世', sourceUrl: 'https://www.westminster-abbey.org/abbey-commemorations/royals/elizabeth-i',
      },
      {
        id: 'elizabeth-tilbury', year: 1588, place: '蒂尔伯里', area: 'europe', location: [0.33, 51.47],
        title: '伊丽莎白一世在蒂尔伯里检阅军队',
        detail: '西班牙舰队进入英吉利海峡后，女王来到泰晤士河畔的营地，向集结的英格兰军队发表演说。今天流传的演说有不同版本。',
        locationNote: '标记取蒂尔伯里河岸一带，表示十六世纪的驻军营地。',
        source: '格林尼治皇家博物馆 · 女王在蒂尔伯里的演说', sourceUrl: 'https://www.rmg.co.uk/stories/royal-history/queen-elizabeth-speech-troops-tilbury',
      },
    ],
  },
  {
    id: 'piye', name: '皮耶', nodes: [
      {ref: 'piye-hermopolis'},
      {ref: 'piye-memphis'},
      {ref: 'piye-heliopolis'},
    ],
  },
  {
    id: 'pakal', name: '帕卡尔大帝', nodes: [
      {
        id: 'pakal-accession', year: 615, place: '拉卡姆哈（今帕伦克）', area: 'northamerica', location: [-92.046, 17.484],
        title: '帕卡尔在拉卡姆哈即位',
        detail: '帕伦克宫殿的铭文记下帕卡尔的即位日期。他在这座玛雅王都在位近七十年。',
        source: '《墨西哥考古》· 帕伦克宫殿铭文', sourceUrl: 'https://arqueologiamexicana.mx/mexico-antiguo/el-palacio-palenque-chiapas',
      },
      {
        id: 'pakal-palace', year: 654, place: '拉卡姆哈 · 王宫', area: 'northamerica', location: [-92.045, 17.485],
        title: '帕卡尔王宫内的新殿落成',
        detail: '宫殿中的这座建筑今天称为E殿。殿内的椭圆形浮雕刻着帕卡尔接受母亲授予王权象征的场景。',
        source: '《墨西哥考古》· 帕伦克宫殿铭文', sourceUrl: 'https://arqueologiamexicana.mx/mexico-antiguo/el-palacio-palenque-chiapas',
      },
      {
        id: 'pakal-inscriptions', year: 683, place: '拉卡姆哈 · 铭文神庙', area: 'northamerica', location: [-92.047, 17.483],
        title: '帕卡尔去世，葬入铭文神庙',
        detail: '玛雅铭文留下了帕卡尔的去世日期。他的石棺保存在神庙深处的墓室内，棺盖上刻有精细的浮雕。',
        source: '墨西哥国家人类学与历史研究所 · 帕伦克与帕卡尔', sourceUrl: 'https://www.inah.gob.mx/foto-del-dia/palenque-la-ciudad-del-gran-senor-pakal',
      },
    ],
  },
  {
    id: 'kak-tiliw-chan-yopaat', name: '卡克·蒂利乌·昌·约帕特', nodes: [
      {ref: 'quirigua-accession'},
      {ref: 'quirigua-calakmul-visit'},
      {ref: 'quirigua-copan-break'},
    ],
  },
  {
    id: 'waxaklajuun-ubaah-kawiil', name: '瓦沙克拉洪·乌巴·卡维尔', nodes: [
      {
        id: 'waxaklajuun-copan', year: 695, place: '科潘', area: 'northamerica', location: [-89.14, 14.84],
        title: '科潘第十三位王即位',
        detail: '这位玛雅君主也以“十八兔”之名为人所知。他继承科潘王位时，莫塔瓜河谷下游的基里瓜仍处于科潘势力范围。',
        source: '沙勒、特拉克斯勒《科潘与基里瓜》', sourceUrl: 'https://bazhum.muzhp.pl/media/texts/contributions-in-new-world-archaeology/2012-tom-4/contributions_in_new_world_archaeology-r2012-t4-s141-158.pdf#page=13',
      },
      {ref: 'quirigua-copan-break'},
    ],
  },
  {
    id: 'chinggis-khan', name: '成吉思汗', nodes: [
      {
        id: 'chinggis-khan-kurultai', place: '斡难河上游',
        chronicleTitle: '成吉思汗建立大蒙古国',
      },
      {ref: 'khwarazm-bukhara'},
      {ref: 'khwarazm-samarkand'},
    ],
  },
  {
    id: 'jalal-khwarazm', name: '札兰丁', nodes: [
      {
        id: 'jalal-ghazna', year: 1221, place: '加兹尼', area: 'centralasia', location: [68.42, 33.55],
        title: '札兰丁在加兹尼会集兵马',
        detail: '蒙古军进攻花剌子模期间，札兰丁离开玉龙杰赤，辗转进入今阿富汗境内，在加兹尼集结力量。',
        source: '《伊朗百科全书》· 札兰丁', sourceUrl: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsahi-mengbirni/',
      },
      {ref: 'khwarazm-parwan'},
    ],
  },
  {
    id: 'ulugh-beg', name: '乌鲁伯', nodes: [
      {
        id: 'ulugh-beg-registan', year: 1420, place: '撒马尔罕 · 雷吉斯坦广场', area: 'centralasia', location: [66.975, 39.654],
        title: '乌鲁伯在撒马尔罕创办的经学院落成',
        detail: '乌鲁伯召集天文学家、数学家在经学院授课和研究，这群学者后来也参与了撒马尔罕天文台的工作。',
        source: '圣安德鲁斯大学数学史档案 · 乌鲁伯', sourceUrl: 'https://mathshistory.st-andrews.ac.uk/Biographies/Ulugh_Beg/',
      },
      {
        id: 'ulugh-beg-stars', place: '撒马尔罕天文台',
        chronicleTitle: '撒马尔罕天文台编成乌鲁伯星表',
      },
    ],
  },
  {
    id: 'al-kashi', name: '贾姆希德·卡西', nodes: [
      {
        id: 'kashi-circumference', year: 1424, place: '撒马尔罕', area: 'centralasia', location: [66.97, 39.65],
        title: '卡西在《论圆周》中给出高精度圆周率',
        detail: '他从圆的内接多边形入手，算出圆周与半径的比值。换算为十进小数，其精度达到小数点后十六位。',
        source: '圣安德鲁斯大学数学史档案 · 卡西', sourceUrl: 'https://mathshistory.st-andrews.ac.uk/Biographies/Al-Kashi/',
      },
      {
        id: 'kashi-arithmetic', year: 1427, place: '撒马尔罕', area: 'centralasia', location: [66.97, 39.65],
        title: '卡西完成《算术之钥》',
        detail: '他为计算者整理整数和分数运算、开方和度量方法，也系统介绍了十进小数的计算。',
        source: '圣安德鲁斯大学数学史档案 · 卡西', sourceUrl: 'https://mathshistory.st-andrews.ac.uk/Biographies/Al-Kashi/',
      },
    ],
  },
  {
    id: 'ahmad-ibrahim-adal', name: '艾哈迈德·伊本·易卜拉欣', nodes: [
      {ref: 'adal-shimbra'},
      {ref: 'adal-wayna-daga'},
    ],
  },
  {
    id: 'manco-inca', name: '曼科·印卡', nodes: [
      {ref: 'manco-yucay'},
      {ref: 'manco-ollantaytambo'},
    ],
  },
  {
    id: 'humayun', name: '胡马雍', nodes: [
      {ref: 'sur-chausa'},
      {ref: 'sur-kannauj'},
      {ref: 'sur-delhi-restoration'},
    ],
  },
  {
    id: 'akbar', name: '阿克巴', nodes: [
      {
        id: 'akbar-kalanaur', year: 1556, place: '卡拉瑙尔', area: 'southasia', location: [75.15, 32.01],
        title: '阿克巴在卡拉瑙尔即位',
        detail: '胡马雍去世后，年仅十三岁的阿克巴在旁遮普的卡拉瑙尔继承莫卧儿皇位。当地至今保存着与即位典礼有关的砖台。',
        source: '印度旁遮普邦古尔达斯普尔地区政府 · 卡拉瑙尔', sourceUrl: 'https://gurdaspur.nic.in/fair-and-festivals/',
      },
      {
        id: 'akbar-jesuits', year: 1580, place: '法泰赫普尔西克里', area: 'southasia', location: [77.66, 27.09],
        title: '阿克巴接见来自果阿的耶稣会士',
        detail: '应阿克巴之邀，第一批耶稣会士抵达莫卧儿宫廷，参加有关信仰的交谈。他们的书信留下了对当时宫廷生活的见闻。',
        source: '乌得勒支大学 · 耶稣会士与阿克巴宫廷', sourceUrl: 'https://research-portal.uu.nl/files/13923076/9789004297203_01_Frederiks_Inleiding_16e_eeuw_II.pdf#page=15',
      },
    ],
  },
  {
    id: 'inca-garcilaso', name: '印卡·加尔西拉索·德拉维加', nodes: [
      {
        id: 'garcilaso-cusco', year: 1560, place: '库斯科', area: 'andes', location: [-71.98, -13.52],
        title: '印卡·加尔西拉索离开故乡库斯科',
        detail: '这位印加贵族女性与西班牙征服者的儿子在库斯科长大。父亲去世之后，他离开安第斯，渡海前往西班牙。',
        source: '秘鲁文化部 · 印卡·加尔西拉索故居博物馆', sourceUrl: 'https://museos.cultura.pe/sites/default/files/publicaciones/pdf/garcilaso%202022.pdf#page=1',
      },
      {
        id: 'garcilaso-cordoba', year: 1591, place: '科尔多瓦', area: 'europe', location: [-4.78, 37.88],
        title: '印卡·加尔西拉索定居科尔多瓦',
        detail: '他从蒙蒂利亚迁到科尔多瓦，继续写作。回忆母系家族所讲述的印加往事，成为他撰写《王家述评》的重要依据。',
        source: '秘鲁库斯科文化局 · 印卡·加尔西拉索诞辰480周年', sourceUrl: 'https://museogarcilaso.culturacusco.gob.pe/mediaelement/pdf/inkagarcilaso/480%20A%C3%91OS%20DEL%20INKA%20GARCILASO%20DE%20LA%20VEGA.pdf#page=10',
      },
    ],
  },
  {
    id: 'ahmad-baba', name: '艾哈迈德·巴巴', nodes: [
      {
        id: 'baba-marrakesh', year: 1594, place: '马拉喀什', area: 'africa', location: [-7.99, 31.63],
        title: '廷巴克图学者巴巴被流放到马拉喀什',
        detail: '摩洛哥占领桑海故地后，学者艾哈迈德·巴巴和家人遭到拘押，被押过撒哈拉。获释后，他在马拉喀什讲授伊斯兰法学。',
        source: '牛津非洲史研究百科全书 · 艾哈迈德·巴巴', sourceUrl: 'https://academic.oup.com/edited-volume/61663/chapter-abstract/553390046',
      },
      {
        id: 'baba-timbuktu', year: 1608, place: '廷巴克图', area: 'africa', location: [-3, 16.77],
        title: '巴巴回到廷巴克图',
        detail: '结束在摩洛哥的流放后，他回到廷巴克图，继续讲学、著述。他有关西非穆斯林社群的记述也流传后世。',
        source: '牛津非洲史研究百科全书 · 艾哈迈德·巴巴', sourceUrl: 'https://academic.oup.com/edited-volume/61663/chapter-abstract/553390046',
      },
    ],
  },
  {
    id: 'guru-arjan', name: '古鲁阿尔琼', nodes: [
      {
        id: 'arjan-amritsar', place: '阿姆利则',
        chronicleTitle: '锡克教《阿底格兰特》安奉于阿姆利则',
      },
      {
        id: 'arjan-lahore', year: 1606, place: '拉合尔', area: 'southasia', location: [74.31, 31.58],
        title: '锡克教第五位古鲁阿尔琼在拉合尔遇难',
        detail: '阿尔琼在莫卧儿统治下遭到拘押，死于拉合尔。锡克社群至今仍纪念他的殉难。',
        source: '《旁遮普研究学刊》· 论古鲁阿尔琼殉难', sourceUrl: 'https://punjab.global.ucsb.edu/sites/default/files/sitefiles/journals/volume12/no1/3_singh.pdf#page=11',
      },
    ],
  },
  {
    id: 'nzinga-mbandi', name: '恩津加·姆班迪', nodes: [
      {
        id: 'nzinga-luanda', year: 1622, place: '罗安达', area: 'africa', location: [13.23, -8.81],
        title: '恩津加代表恩东戈赴罗安达谈判',
        detail: '恩津加奉兄长之命，与葡萄牙总督商议双方关系。两年后她接过恩东戈王位。',
        source: '波士顿大学非洲基督教传记辞典 · 恩津加', sourceUrl: 'https://dacb.org/stories/angola/njinga/',
      },
      {
        id: 'nzinga-matamba', year: 1631, place: '马坦巴地区', area: 'africa', location: [17.5, -9.4],
        title: '恩津加在马坦巴建立统治中心',
        detail: '在与葡萄牙人争夺恩东戈的过程中，恩津加取得马坦巴的统治权，以此继续经营她的王国。',
        dateNote: '夺取马坦巴是约1630至1631年之间的过程，此处取约1631年。',
        locationNote: '地点取今安哥拉马兰热以东的马坦巴历史地区，具体王庭位置未定。',
        source: '牛津非洲史研究百科全书 · 恩津加', sourceUrl: 'https://academic.oup.com/edited-volume/61663/chapter-abstract/553473919',
      },
    ],
  },
  {
    id: 'vasco-da-gama', name: '瓦斯科·达·伽马', nodes: [
      {
        id: 'gama-departs-lisbon', year: 1497, place: '里斯本 · 塔霍河口', area: 'europe', location: [-9.21, 38.692],
        title: '达·伽马率船队从里斯本驶向印度',
        detail: '四艘葡萄牙船只离开塔霍河口，沿大西洋南下。船队打算绕过非洲，进入通往印度的航路。',
        source: '美国海事博物馆 · 达·伽马', sourceUrl: 'https://exploration.marinersmuseum.org/subject/vasco-da-gama/',
      },
      {
        id: 'gama-malindi', year: 1498, place: '马林迪', area: 'africa', location: [40.12, -3.22],
        title: '达·伽马在马林迪延请领航员',
        detail: '船队抵达东非海岸的斯瓦希里港市马林迪，在当地得到领航员的帮助，随后横渡印度洋。',
        source: '美国海事博物馆 · 达·伽马', sourceUrl: 'https://exploration.marinersmuseum.org/subject/vasco-da-gama/',
      },
      {
        id: 'gama-calicut', place: '卡利卡特',
        chronicleTitle: '达·伽马绕过非洲抵达印度',
      },
    ],
  },
  {
    id: 'ferdinand-magellan', name: '费尔南·麦哲伦', nodes: [
      {
        id: 'magellan-elcano-depart', year: 1519, place: '桑卢卡尔-德巴拉梅达', area: 'europe', location: [-6.35, 36.79],
        title: '麦哲伦船队从瓜达尔基维尔河口出海',
        detail: '五艘船由麦哲伦率领驶入大西洋，目标是向西寻找前往香料群岛的航路。埃尔卡诺也在这一批出航者之中。',
        source: '西班牙国家地理研究所 · 首次环球航行图', sourceUrl: 'https://www.ign.es/web/resources/docs/IGNCnig/ANE/Capitulos/06_Historicaloverview_2024.pdf#page=25',
      },
      {
        id: 'magellan-strait-pacific', year: 1520, place: '麦哲伦海峡西口', area: 'southamerica', location: [-74.69, -52.74],
        title: '船队穿过南美洲南端海峡，驶入太平洋',
        detail: '船只沿南美大陆与火地岛之间的水道向西航行。离开西口后，横渡太平洋成为这次航行的下一段。',
        locationNote: '标记取海峡西口一带，表示船队驶入太平洋的海域。',
        source: '西班牙国家地理研究所 · 首次环球航行图', sourceUrl: 'https://www.ign.es/web/resources/docs/IGNCnig/ANE/Capitulos/06_Historicaloverview_2024.pdf#page=25',
      },
      {
        id: 'magellan-mactan', year: 1521, place: '麦克坦岛', area: 'eastasia', location: [124.016, 10.311],
        title: '麦克坦岛居民抵抗来袭船队，麦哲伦身亡',
        detail: '麦哲伦卷入宿务及邻近岛屿的政治冲突。4月27日，拉普拉普一方的战士抵抗登岛者，麦哲伦在交战中死亡。',
        source: '菲律宾国家历史委员会 · 麦克坦历史标志', sourceUrl: 'https://philhistoricsites.nhcp.gov.ph/registry_database/mactan-ruta-ng-ekspedisyon-magallanes-elcano-sa-pilipinas/',
      },
    ],
  },
  {
    id: 'juan-sebastian-elcano', name: '胡安·塞瓦斯蒂安·埃尔卡诺', nodes: [
      {ref: 'magellan-elcano-depart'},
      {ref: 'magellan-strait-pacific'},
      {
        id: 'elcano-tidore', year: 1521, place: '蒂多雷岛', area: 'eastasia', location: [127.45, 0.68],
        title: '埃尔卡诺随最后两艘船抵达蒂多雷',
        detail: '在麦哲伦身亡以后，特立尼达号和维多利亚号到达盛产丁香的蒂多雷岛。当地统治者接见来客，埃尔卡诺随后指挥维多利亚号向西返航。',
        locationNote: '记录可定位到蒂多雷岛，标记位于岛的东岸港区。',
        source: '西班牙陆军博物馆 · 船队到达摩鹿加群岛', sourceUrl: 'https://ejercito.defensa.gob.es/museo/HECHOS_HISTORICOS/HECHOS_HISTORICOS/11.08_noviembre_LLEGADA_DE_LA_EXPEDICION_MAGALLANES-ELCANO_A_LAS_MOLUCAS.html',
      },
      {
        id: 'elcano-circumnavigation', place: '塞维利亚',
        chronicleTitle: '维多利亚号完成首次环球航行',
      },
    ],
  },
  {
    id: 'andres-de-urdaneta', name: '安德烈斯·德·乌尔达内塔', nodes: [
      {
        id: 'urdaneta-cebu', year: 1565, place: '宿务', area: 'eastasia', location: [123.906, 10.293],
        title: '乌尔达内塔随船从宿务启程横渡太平洋',
        detail: '圣佩德罗号离开宿务前往新西班牙，船长为费利佩·德·萨尔塞多，乌尔达内塔负责领航。返航路的东端在美洲。',
        source: '乌尔达内塔故乡纪念项目 · 航海家生平', sourceUrl: 'https://www.andresurdaneta.eus/en/andres-de-urdaneta/biography',
      },
      {
        id: 'urdaneta-acapulco', place: '阿卡普尔科',
        chronicleTitle: '跨太平洋返航打通美洲与菲律宾航线',
      },
    ],
  },
  {
    id: 'artemisia-gentileschi', name: '阿尔泰米西娅·真蒂莱斯基', nodes: [
      {
        id: 'artemisia-florence', year: 1616, place: '佛罗伦萨', area: 'europe', location: [11.256, 43.773],
        title: '真蒂莱斯基加入佛罗伦萨绘画学院',
        detail: '真蒂莱斯基进入佛罗伦萨的绘画学院，跻身获此资格的首批女性画家。学院成员的身份也让她能在学院法庭处理与订货、欠款有关的事务。',
        source: '佛罗伦萨育婴院博物馆 · 真蒂莱斯基在佛罗伦萨', sourceUrl: 'https://www.museodeglinnocenti.it/en/mostra/artemisia-gentileschi-a-firenze/',
      },
      {
        id: 'artemisia-naples', year: 1630, place: '那不勒斯', area: 'europe', location: [14.254, 40.845],
        title: '真蒂莱斯基迁居那不勒斯',
        detail: '她在这座港口城市建立画室，创作宗教画，并接受大型委托。那不勒斯成为她后半生主要的工作地点。',
        source: '佛罗伦萨育婴院博物馆 · 真蒂莱斯基在佛罗伦萨', sourceUrl: 'https://www.museodeglinnocenti.it/en/mostra/artemisia-gentileschi-a-firenze/',
      },
    ],
  },
  {
    id: 'abel-tasman', name: '阿贝尔·塔斯曼', nodes: [
      {
        id: 'tasman-batavia', year: 1642, place: '巴达维亚', area: 'eastasia', location: [106.81, -6.13],
        title: '塔斯曼从巴达维亚启航',
        detail: '荷兰东印度公司派出两艘船，从爪哇的巴达维亚港出发。塔斯曼率船队先往毛里求斯，随后向南太平洋航行。',
        source: '澳大利亚国家海事博物馆 · 塔斯曼航程', sourceUrl: 'https://www.sea.museum/en/learn/resource/navigators/abel-tasman/where-did-they-go',
      },
      {
        id: 'tasman-lutruwita', year: 1642, place: '塔斯马尼亚东岸 · 北湾', area: 'oceania', location: [147.97, -42.85],
        title: '塔斯曼船队测绘帕拉瓦人居住的岛屿海岸',
        detail: '船队沿今天塔斯马尼亚岛的南岸转向东岸，在北湾抛锚。船员划小艇探岸时，留在旗舰上的塔斯曼看见林间升起烟柱。',
        locationNote: '两艘船的具体停泊点难以精确复原，位置取北湾海域。',
        source: '澳大利亚国家海事博物馆 · 塔斯曼航程', sourceUrl: 'https://www.sea.museum/en/learn/resource/navigators/abel-tasman/where-did-they-go',
      },
      {
        id: 'tasman-mohua', year: 1642, place: '莫胡阿湾（今金湾）', area: 'oceania', location: [172.977, -40.804],
        title: '毛利人在莫胡阿湾与塔斯曼船队相遇',
        detail: '当地毛利人驾独木舟来到两艘荷兰船只近旁。次日双方发生冲突，荷兰方面有四名船员死亡。塔斯曼的船队随后离开，没有在新西兰登陆。',
        locationNote: '船只停泊在湾东部怀努伊湾口的近海，标记取该海域。',
        source: '新西兰保护部 · 塔斯曼在金湾的航海记录', sourceUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/abel-tasman-monument/',
      },
      {
        id: 'tasman-tongatapu', year: 1643, place: '汤加塔布岛西北岸', area: 'oceania', location: [-175.34, -21.07],
        title: '汤加塔布岛居民与塔斯曼船队交换物资',
        detail: '汤加塔布岛居民驾舟向来船提供食物等物资，船员也来到岸上。此次会面被记入航海日志，并留下了岛上聚落的图像。',
        locationNote: '标记取岛西北的希希福海岸，表示会面和交换物资的地区。',
        source: '澳大利亚国家海事博物馆 · 塔斯曼航程', sourceUrl: 'https://www.sea.museum/en/learn/resource/navigators/abel-tasman/where-did-they-go',
      },
    ],
  },
];
