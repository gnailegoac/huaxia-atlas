// Nodes are ordered within a war, including events in the same civil year.
// A chronicleTitle reuses the dated record, location and sources in the atlas.
window.ATLAS_WAR_TRACKS = [
  {
    id: 'greco-persian-wars', name: '希波战争', nodes: [
      {
        id: 'ionian-revolt', year: -499, phase: '爆发', place: '米利都', area: 'westasia', location: [27.28, 37.53],
        title: '伊奥尼亚起义从米利都兴起', detail: '小亚细亚西岸的希腊城邦起兵反抗波斯统治。米利都的阿里斯塔戈拉斯向希腊本土求援，雅典等城邦加入冲突。',
        source: '《伊朗百科全书》· 伊奥尼亚起义', sourceUrl: 'https://www.iranicaonline.org/articles/ionian-revolt/',
      },
      {
        id: 'marathon', year: -490, phase: '会战', place: '马拉松平原', area: 'europe', location: [23.98, 38.12],
        title: '雅典与普拉提亚军队在马拉松获胜', detail: '在雅典东北的平原上，雅典人和普拉提亚盟军击败波斯远征军。大流士一世此次对雅典的远征告终。',
        source: '希腊文化部 · 马拉松胜利纪念碑', sourceUrl: 'https://2500years.culture.gov.gr/en/chapters/persiki-polemi/to-tropaio-ton-athinaion-ston-marathona',
      },
      {
        id: 'salamis', year: -480, phase: '转折', place: '萨拉米斯海峡', area: 'europe', location: [23.57, 37.95],
        title: '希腊城邦联合舰队在萨拉米斯获胜', detail: '薛西斯一世的军队进入雅典后，希腊城邦舰队在附近海峡击败波斯舰队。波斯的部分陆军继续留在希腊作战。',
        source: '希腊文化部 · 萨拉米斯海战', sourceUrl: 'https://2500years.culture.gov.gr/en/chapters/i-naumachia-tis-salaminas/epitimvia-stili',
      },
      {
        id: 'plataea', year: -479, phase: '决战', place: '普拉提亚', area: 'europe', location: [23.27, 38.22],
        title: '希腊联军在普拉提亚击败波斯主力', detail: '联军在维奥蒂亚击败马尔多尼奥斯率领的波斯军队，结束了这次对希腊本土的入侵。此后双方仍在爱琴海和小亚细亚交战。',
        source: '希腊文化部 · 普拉提亚纪念三脚鼎', sourceUrl: 'https://2500years.culture.gov.gr/en/chapters/persiki-polemi/o-tripodas-ton-plataion',
      },
    ],
  },
  {
    id: 'qin-unification', name: '秦统一六国战争', nodes: [
      {
        id: 'qin-annexes-han', year: -230, phase: '灭韩', place: '新郑', area: 'china', location: [113.72, 34.40],
        title: '秦灭韩，新郑失去国都地位', detail: '秦俘获韩王安，将韩地纳入郡县。新郑作为韩国都城的历史结束，韩成为六国中第一个被秦吞并的国家。',
        source: '郑州市人大常委会 · 郑韩故城史迹', sourceUrl: 'https://www.zzrd.gov.cn/html/news/4/2014-05/29/6330.html',
      },
      {
        id: 'handan-falls', year: -228, phase: '破赵', place: '邯郸', area: 'china', location: [114.46, 36.57],
        title: '秦攻取邯郸，俘赵王迁', detail: '赵都邯郸落入秦手。赵公子嘉率余部退到代地，仍维持政权，直至公元前222年被秦吞并。',
        source: '北京市国防动员办公室 · 秦灭赵之战', sourceUrl: 'https://gdb.beijing.gov.cn/rf_rfwh/rf_fkfzzs/201911/t20191121_518041.html',
      },
      {
        id: 'daliang-falls', year: -225, phase: '灭魏', place: '大梁', area: 'china', location: [114.35, 34.80],
        title: '大梁陷落，魏国灭亡', detail: '魏都大梁失守，魏王假降秦。秦取得魏地，战国时期以大梁为中心的魏国政权终结。',
        locationNote: '战国大梁遗址深埋在今开封一带，点位取古都所在区域。',
        source: '陕西地方志 · 秦王政二十二年大事记', sourceUrl: 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923616206405975.pdf#page=50',
      },
      {
        id: 'qin-unifies', phase: '结束', place: '咸阳', chronicleTitle: '秦统一六国',
      },
    ],
  },
  {
    id: 'second-punic-war', name: '第二次布匿战争', nodes: [
      {
        id: 'saguntum-falls', year: -219, phase: '导火索', place: '萨贡托', area: 'europe', location: [-0.28, 39.68],
        title: '汉尼拔攻下萨贡托', detail: '迦太基军队夺取伊比利亚半岛东岸的萨贡托。罗马就这座城市的命运向迦太基交涉，双方次年正式开战。',
        source: '世界历史百科 · 第二次布匿战争年表', sourceUrl: 'https://www.worldhistory.org/timeline/Second_Punic_War/',
      },
      {
        id: 'rome-carthage-war', year: -218, phase: '开战', place: '迦太基', area: 'africa', location: [10.32, 36.85],
        title: '罗马使团在迦太基宣布开战', detail: '罗马派使节到迦太基追究萨贡托陷落的责任。交涉破裂，两国进入战争状态。',
        source: '美国中西部及南部古典学会 · 李维与波利比乌斯笔下的使团', sourceUrl: 'https://camws.org/sites/default/files/26862%20Livius%20Criticus.pdf#page=1',
      },
      {
        id: 'cannae', year: -216, phase: '会战', place: '坎尼', area: 'europe', location: [16.15, 41.30],
        title: '汉尼拔在坎尼击败罗马军队', detail: '罗马在意大利南部蒙受重创。汉尼拔赢得了这场会战，罗马仍继续作战，战争又延续了十多年。',
        source: '意大利文化部 · 坎尼考古公园', sourceUrl: 'https://cultura.gov.it/luogo/parco-archeologico-di-canne-della-battaglia-e-antiquarium',
      },
      {
        id: 'zama', year: -202, phase: '转折', place: '扎马一带', area: 'africa', location: [9.29, 36.11],
        title: '西庇阿在北非击败汉尼拔', detail: '战事转至北非后，罗马统帅西庇阿与努米底亚盟军获胜。迦太基随后接受议和。',
        locationNote: '战场的确切位置仍有争论，标记取今突尼斯境内的古扎马城一带。',
        source: '芝加哥大学 · 弗兰克《罗马史》第七章', sourceUrl: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/FRAAHR/7%2A.html',
      },
      {
        id: 'carthage-peace', year: -201, phase: '和约', place: '迦太基', area: 'africa', location: [10.32, 36.85],
        title: '迦太基与罗马缔结和约', detail: '迦太基放弃海外领地，承担赔款，其对外用兵也受到约束。第二次布匿战争结束。',
        source: '阿庇安《罗马史》· 布匿战争', sourceUrl: 'https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-14',
      },
    ],
  },
  {
    id: 'chen-sheng-uprising', name: '陈胜、吴广起义', nodes: [
      {
        id: 'dazexiang-uprising', phase: '爆发', place: '大泽乡', chronicleTitle: '陈胜、吴广在大泽乡起事',
      },
      {
        id: 'chen-sheng-king', year: -209, phase: '建政', place: '陈县', area: 'china', location: [114.89, 33.73],
        title: '陈胜在陈县称王', detail: '进入陈县后，陈胜召集当地三老豪杰议事，称王，号张楚。大泽乡出发的起义军由此有了自己的政权。',
        source: '司马迁《史记》· 陈涉世家', sourceUrl: 'https://www.shidianguji.com/book/SK0698/chapter/1l9z5yz6kndij',
      },
      {
        id: 'chen-sheng-death', year: -208, phase: '败亡', place: '下城父一带', area: 'china', location: [116.22, 33.50],
        title: '陈胜退至下城父遇害', detail: '秦军攻破张楚军队后，陈胜在退途中被随从杀害。陈胜所遣各部及其他反秦势力仍在继续起兵。',
        locationNote: '下城父约在今安徽蒙城西北一带，标记为概略位置。',
        source: '周口市人民政府 · 陈胜、吴广', sourceUrl: 'https://www.zhoukou.gov.cn/page_pc/zjzk/zkyx/rwzk/articleADD58E749CE0480F8AFED38AA38900CA.html',
      },
    ],
  },
  {
    id: 'first-jewish-roman-war', name: '第一次犹太战争', nodes: [
      {
        id: 'jerusalem-revolt', year: 66, phase: '爆发', place: '耶路撒冷', area: 'westasia', location: [35.235, 31.778],
        title: '耶路撒冷圣殿停止为罗马皇帝献祭', detail: '圣殿原来每日为皇帝举行献祭。祭司停止这一仪式，公开打破与罗马的政治关系，成为起义爆发的标志。',
        source: '《哈佛神学评论》· 公元66年的献祭争议', sourceUrl: 'https://www.cambridge.org/core/journals/harvard-theological-review/article/abs/debate-on-the-loyal-sacrifices-ad-66/17834B5C6DCDD7B5E97838350BBB9B3C',
      },
      {
        id: 'jerusalem-second-temple', phase: '转折', place: '耶路撒冷', chronicleTitle: '耶路撒冷第二圣殿被毁',
      },
      {
        id: 'masada-falls', year: 73, phase: '结束', place: '马萨达', area: 'westasia', location: [35.35, 31.315],
        title: '马萨达要塞陷落', detail: '耶路撒冷失守后，死海西岸的马萨达仍由起义者据守。罗马军队最终占领要塞，战争结束。',
        dateNote: '围城结束有公元73年和74年两种断代。地图用73年作为代表年。',
        source: '大都会艺术博物馆 · 罗马与帕提亚之间的世界', sourceUrl: 'https://www.metmuseum.org/exhibitions/listings/2019/world-between-empires-art-and-identity-ancient-middle-east/exhibition-galleries',
      },
    ],
  },
  {
    id: 'an-shi-rebellion', name: '安史之乱', nodes: [
      {
        id: 'fanyang-revolt', phase: '爆发', place: '范阳', chronicleTitle: '安禄山从范阳起兵，安史之乱爆发',
      },
      {
        id: 'an-lushan-luoyang', year: 756, phase: '建政', place: '洛阳', area: 'china', location: [112.47, 34.68],
        title: '安禄山在洛阳称帝', detail: '安禄山以洛阳为都，建立燕政权。唐的东都成为与朝廷相抗的政治中心。',
        source: '陕西师范大学 · 武则天的洛阳、玄宗的长安', sourceUrl: 'https://www.snu.edu.cn/info/1016/2855.htm',
      },
      {
        id: 'tang-recovers-changan', year: 757, phase: '转折', place: '长安', area: 'china', location: [108.94, 34.25],
        title: '唐军收复长安', detail: '唐军与回纥援军收复长安，随后收复洛阳。朝廷得以返回都城，河北等地的战事仍在继续。',
        source: '陕西地方志 · 《武功县志》', sourceUrl: 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923609703350740.pdf#page=47',
      },
      {
        id: 'shi-chaoyi-defeat', year: 763, phase: '结束', place: '幽州一带', area: 'china', location: [116.3, 40.0],
        title: '史朝义败亡，安史之乱结束', detail: '史朝义败走河北，部将相继归降唐廷。燕政权瓦解，河北部分旧将获准继续出任地方节度使。',
        locationNote: '史朝义败亡前曾向范阳撤退，各书对他最后身处何地记载有异。地图定位幽州一带。',
        source: '清华大学出版社 · 安史之乱与河北藩镇', sourceUrl: 'https://www.tup.tsinghua.edu.cn/upload/books/yz/078987-01.pdf#page=12',
      },
    ],
  },
  {
    id: 'hundred-years-war', name: '英法百年战争', nodes: [
      {
        id: 'guyenne-dispute', year: 1337, phase: '爆发', place: '圣马凯尔', area: 'europe', location: [-0.23, 44.57],
        title: '英法围绕吉耶讷领地开战', detail: '法国官员试图接管波尔多上游的圣马凯尔。随后腓力六世宣布收回英王在西南法兰西的封地，两国就当地归属展开长期战争。',
        source: '明尼苏达大学 · 百年战争初期的加斯科涅', sourceUrl: 'https://conservancy.umn.edu/server/api/core/bitstreams/44c787c9-9c84-48f5-ae40-ac2bc7115101/content#page=22',
      },
      {
        id: 'crecy', year: 1346, phase: '会战', place: '克雷西', area: 'europe', location: [1.89, 50.26],
        title: '英军赢得克雷西会战', detail: '战争初期，爱德华三世的军队在法国北部击败法军。英军次年占领加来，在海峡对岸取得长期据点。',
        source: '英国皇家军械博物馆 · 百年战争', sourceUrl: 'https://royalarmouries.org/objects-and-stories/stories/the-hundred-years-war-1337-1453',
      },
      {
        id: 'agincourt', year: 1415, phase: '会战', place: '阿金库尔', area: 'europe', location: [2.14, 50.46],
        title: '亨利五世在阿金库尔获胜', detail: '亨利五世在法兰西北部取得胜利。此后数年，英格兰王室把在法国北部的控制扩展到诺曼底的大部分地区。',
        source: '英国皇家军械博物馆 · 百年战争', sourceUrl: 'https://royalarmouries.org/objects-and-stories/stories/the-hundred-years-war-1337-1453',
      },
      {
        id: 'orleans-relieved', year: 1429, phase: '转折', place: '奥尔良', area: 'europe', location: [1.91, 47.90],
        title: '贞德参与解除奥尔良之围', detail: '贞德随援军进入奥尔良。英军于五月撤围，法军掌握卢瓦尔河中段局势，王太子查理同年得以赴兰斯加冕。',
        source: '英国皇家军械博物馆 · 百年战争', sourceUrl: 'https://royalarmouries.org/objects-and-stories/stories/the-hundred-years-war-1337-1453',
      },
      {
        id: 'castillon', year: 1453, phase: '决战', place: '卡斯蒂永', area: 'europe', location: [-0.01, 44.86],
        title: '法军在卡斯蒂永击败英军', detail: '英格兰统帅塔尔博特在卡斯蒂永阵亡。波尔多的英方守军失去外援，法军得以围城。',
        source: '加斯科涅卷宗项目 · 1453年阿基坦纪年', sourceUrl: 'https://www.gasconrolls.org/en/edition/calendars/C61_140/chronological.html',
      },
      {
        id: 'bordeaux-surrenders', year: 1453, phase: '结束', place: '波尔多', area: 'europe', location: [-0.57, 44.84],
        title: '波尔多向法国国王投降', detail: '十月，波尔多的守军与法方议定撤离。英格兰失去在西南法兰西的统治，百年战争的主要战事结束。',
        source: '加斯科涅卷宗项目 · 1453年阿基坦纪年', sourceUrl: 'https://www.gasconrolls.org/en/edition/calendars/C61_140/chronological.html',
      },
    ],
  },
  {
    id: 'conquest-of-tenochtitlan', name: '特诺奇蒂特兰征服战争', nodes: [
      {
        id: 'tenochtitlan-entry', year: 1519, phase: '入城', place: '特诺奇蒂特兰', area: 'northamerica', location: [-99.13, 19.43],
        title: '蒙特祖马二世与科尔特斯在都城相见', detail: '十一月，科尔特斯及其原住民盟友进入墨西加都城。蒙特祖马二世最初接待来者，后来遭西班牙人扣押。',
        source: '墨西哥国立自治大学 · 蒙特祖马与科尔特斯的会面', sourceUrl: 'https://e1.portalacademico.cch.unam.mx/alumno/historiademexico1/unidad3/conquistademexico/conquistadetenochtitlan',
      },
      {
        id: 'tenochtitlan-retreat', year: 1520, phase: '转折', place: '特诺奇蒂特兰西堤', area: 'northamerica', location: [-99.17, 19.44],
        title: '墨西加人迫使科尔特斯一行撤出都城', detail: '城中交战后，西班牙人及盟友连夜沿通往特拉科潘的堤道撤退，损失惨重。退至特拉斯卡拉后，他们重新集结。',
        locationNote: '标记取昔日通往特拉科潘的西侧堤道一带。',
        source: '墨西哥国立自治大学 · 特诺奇蒂特兰的征服', sourceUrl: 'https://e1.portalacademico.cch.unam.mx/alumno/historiademexico1/unidad3/conquistademexico/conquistadetenochtitlan',
      },
      {
        id: 'tenochtitlan-fall', phase: '陷落', place: '特诺奇蒂特兰', chronicleTitle: '特诺奇蒂特兰陷落',
      },
    ],
  },
  {
    id: 'babur-northern-india', name: '巴布尔征服北印度', nodes: [
      {
        id: 'panipat-babur', phase: '建政', place: '帕尼帕特', chronicleTitle: '巴布尔在帕尼帕特奠立莫卧儿政权',
      },
      {
        id: 'khanua', year: 1527, phase: '会战', place: '坎瓦', area: 'southasia', location: [77.54, 27.04],
        title: '巴布尔在坎瓦击败拉杰普特联军', detail: '梅瓦尔君主拉纳·桑伽率领诸部与巴布尔争夺北印度。坎瓦一役巩固了新兴莫卧儿政权在阿格拉周边的地位。',
        source: '印度高校信息与图书馆网络中心 · 莫卧儿帝国的建立', sourceUrl: 'https://ebooks.inflibnet.ac.in/icp01/chapter/origin-and-foundation-of-mughal-empire-babar-humayun-and-sher-shah-interregnum/',
      },
      {
        id: 'ghaghra', year: 1529, phase: '东进', place: '加格拉河口一带', area: 'southasia', location: [84.76, 25.73],
        title: '巴布尔在加格拉河一带击败阿富汗诸部', detail: '巴布尔继续沿恒河向东扩张，在比哈尔与阿富汗势力交战并获胜。莫卧儿政权的影响由德里、阿格拉一带延伸到恒河中游。',
        locationNote: '史料将会战系于加格拉河与恒河交汇处附近。标记表示河口一带。',
        source: '北孟加拉大学 · 莫卧儿统治下的比哈尔', sourceUrl: 'https://ir.nbu.ac.in/server/api/core/bitstreams/29ffb832-06ae-48f4-87b3-0b1d42370e0a/content#page=24',
      },
    ],
  },
  {
    id: 'moroccan-invasion-songhai', name: '摩洛哥入侵桑海', nodes: [
      {
        id: 'marrakesh-expedition', year: 1590, phase: '出征', place: '马拉喀什', area: 'africa', location: [-7.99, 31.63],
        title: '萨阿德王朝的远征军从马拉喀什出发', detail: '摩洛哥苏丹派出的军队在十月离开马拉喀什，穿越撒哈拉沙漠，前往桑海控制的尼日尔河流域。',
        source: '联合国教科文组织 · 《非洲通史》第五卷', sourceUrl: 'https://unesdoc.unesco.org/ark:/48223/pf0000121577',
      },
      {
        id: 'tondibi', year: 1591, phase: '转折', place: '通迪比', area: 'africa', location: [-0.23, 16.65],
        title: '桑海军在通迪比战败', detail: '摩洛哥远征军在桑海都城加奥以北的尼日尔河畔获胜。桑海王廷失去保卫河湾主要城市的能力。',
        locationNote: '标记位于通迪比聚落，表示附近发生会战的河畔地区。',
        source: '大都会艺术博物馆 · 撒哈拉南缘的艺术与帝国', sourceUrl: 'https://www.metmuseum.org/exhibitions/sahel-art-empire-sahara/inside-the-exhibition',
      },
      {
        id: 'gao-occupied', year: 1591, phase: '陷落', place: '加奥', area: 'africa', location: [-0.04, 16.27],
        title: '摩洛哥远征军占领桑海都城加奥', detail: '通迪比战败后，加奥落入远征军之手，尼日尔河沿岸多个商贸中心也相继易手。桑海势力退往南方，继续抵抗。',
        source: '联合国教科文组织 · 《非洲通史》第五卷', sourceUrl: 'https://unesdoc.unesco.org/ark:/48223/pf0000121577',
      },
    ],
  },
  {
    id: 'imjin-war', name: '壬辰战争（万历朝鲜之役）', nodes: [
      {
        id: 'busan-invasion', year: 1592, phase: '爆发', place: '釜山', area: 'eastasia', location: [129.05, 35.14],
        title: '日军在釜山登陆，侵朝战争爆发', detail: '丰臣秀吉派出的军队在朝鲜半岛东南沿海登陆，迅速向汉城推进。朝鲜朝廷撤向北方，并向明廷求援。',
        source: '《成均东亚研究学刊》· 壬辰战争首年', sourceUrl: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003203357',
      },
      {
        id: 'pyongyang-recovers', year: 1593, phase: '转折', place: '平壤', area: 'eastasia', location: [125.75, 39.03],
        title: '朝鲜与明朝联军收复平壤', detail: '联军夺回平壤城，日军向汉城方向撤退。朝鲜北部的重要城市由此回到朝鲜王朝控制下。',
        source: '韩国国立中央博物馆 · 壬辰倭乱', sourceUrl: 'https://modu.museum.go.kr/explore/video/632',
      },
      {
        id: 'noryang', year: 1598, phase: '结束', place: '露梁海峡', area: 'eastasia', location: [127.87, 34.95],
        title: '露梁海战后，日军撤离朝鲜', detail: '朝鲜与明朝水师在露梁与撤退的日军交战，朝鲜将领李舜臣阵亡。此役成为这场战争的最后一次海上大战。',
        source: '韩国学中央研究院 · 露梁海战', sourceUrl: 'https://encykorea.aks.ac.kr/Article/E0012716',
      },
    ],
  },
  {
    id: 'chu-han-contention', name: '楚汉战争', nodes: [
      {
        id: 'hongmen-banquet', year: -206, phase: '前奏', place: '鸿门', area: 'china', location: [109.28, 34.46],
        title: '刘邦到鸿门会见项羽',
        detail: '秦都陷落后，项羽率军进入关中。刘邦到鸿门赴宴，暂时缓和了双方围绕关中归属的冲突。',
        locationNote: '据今西安临潼新丰一带的鸿门旧址定位。',
        source: '中国新闻网 · 鸿门宴史迹', sourceUrl: 'https://www.chinanews.com/cul/news/2008/12-04/1473780.shtml',
      },
      {
        id: 'chu-han-pengcheng', year: -205, phase: '转折', place: '彭城', area: 'china', location: [117.185, 34.265],
        title: '项羽在彭城击败刘邦联军',
        detail: '刘邦率诸侯联军占领彭城，项羽回师击败联军。刘邦退向荥阳，争夺楚都的战事转为楚汉长期对峙。',
        locationNote: '战事涉及彭城内外和附近水系，定位古城所在的今徐州市区。',
        source: '司马迁《史记》· 高祖本纪', sourceUrl: 'https://zh.wikisource.org/zh-hans/史記/卷008',
      },
      {
        id: 'chu-han-gaixia', year: -202, phase: '决战', place: '垓下一带', area: 'china', location: [117.64, 33.33],
        title: '垓下决战后楚军瓦解',
        detail: '刘邦会合韩信、彭越等部，在垓下击败项羽。项羽突围后身亡，刘邦在随后数月建立汉朝。',
        locationNote: '垓下地望有争议，取安徽固镇濠城与灵璧南部之间的传统定位。',
        source: '西北师范大学历史文化学院 · 楚汉战争示意图', sourceUrl: 'https://lswh.nwnu.edu.cn/_upload/article/files/e1/cf/8a68957a4b0780ad4ffaf79bfcdf/2e8385fb-47c5-4e70-80d5-3a74ad18dedc.pdf#page=40',
      },
    ],
  },
  {
    id: 'red-cliffs-campaign', name: '赤壁之战与荆州争夺', nodes: [
      {
        id: 'changban-liu-bei', year: 208, phase: '前奏', place: '当阳长坂', area: 'china', location: [111.78, 30.82],
        title: '刘备在当阳长坂败退',
        detail: '刘备南撤途中在当阳被曹操追及，部众离散。刘备重新收拢力量，转而与孙权方面联合。',
        locationNote: '长坂具体战场有不同考证，地图以今当阳城区附近表示。',
        source: '《三国志》卷三十二 · 先主传', sourceUrl: 'https://www.shidianguji.com/zh/book/7514547545549307939/chapter/1levou4k3bb4f',
      },
      {
        id: 'red-cliffs-alliance', phase: '转折', place: '赤壁、乌林一带',
        chronicleTitle: '孙权、刘备联军在赤壁击退曹军',
        locationNote: '赤壁地点有多种考证，地图沿用今湖北赤壁市西北赤壁、乌林一带的常用定位。',
      },
      {
        id: 'zhou-yu-jiangling', year: 209, phase: '战后格局', place: '江陵', area: 'china', location: [112.18, 30.35],
        title: '周瑜取得江陵',
        detail: '赤壁之战后，周瑜与曹仁在江陵一带相持。曹仁撤离，孙权一方取得南郡治所，曹操仍掌握襄阳及汉水北部。',
        source: '澳大利亚国立大学 · 张磊夫论江陵的争夺', sourceUrl: 'https://openresearch-repository.anu.edu.au/bitstream/1885/159522/1/EAH01_01.pdf#page=14',
      },
    ],
  },
  {
    id: 'goryeo-khitan-wars', name: '高丽与契丹的战争', nodes: [
      {
        id: 'seo-hui-negotiation', year: 993, phase: '第一次入侵', place: '安戎镇一带', area: 'eastasia', location: [125.66, 39.62],
        title: '徐熙与契丹交涉停战',
        detail: '契丹第一次大举入侵高丽期间，徐熙同萧逊宁交涉。双方休兵，高丽随后向鸭绿江以南拓展据点。',
        locationNote: '按韩国国史教材将会谈定位于今安州附近，营帐确址未详。',
        source: '韩国国史编纂委员会 · 高丽与契丹的关系', sourceUrl: 'https://contents.history.go.kr/mobile/ta/view.do?levelId=ta_h31_0050_0010_0030',
      },
      {
        id: 'khitan-gaegyeong', year: 1011, phase: '都城易手', place: '开京', area: 'eastasia', location: [126.55, 37.98],
        title: '契丹军进入高丽都城开京',
        detail: '第二次入侵中，高丽显宗南避。契丹军一度进入开京，高丽王廷此后返回都城。',
        source: '韩国国史编纂委员会 · 契丹第二次入侵', sourceUrl: 'https://contents.history.go.kr/mobile/hm/view.do?levelId=hm_048_0050',
      },
      {
        id: 'gang-gamchan-gwiju', year: 1019, phase: '决战', place: '龟州一带', area: 'eastasia', location: [125.24, 39.97],
        title: '姜邯赞在龟州击败契丹军',
        detail: '契丹第三次入侵期间，姜邯赞统领高丽军在龟州获胜。此后高丽与辽逐渐恢复交往。',
        locationNote: '龟州约在今朝鲜平安北道龟城，标记表示城外会战一带。',
        source: '韩国学中央研究院 · 龟州大捷', sourceUrl: 'https://encykorea.aks.ac.kr/Article/E0006043',
      },
    ],
  },
  {
    id: 'jin-song-early-wars', name: '宋金战争（靖康至绍兴和议）', nodes: [
      {
        id: 'jingkang-kaifeng', phase: '北宋覆亡', place: '东京开封府',
        chronicleTitle: '靖康之变与南宋建立',
      },
      {
        id: 'yue-fei-yancheng', year: 1140, phase: '会战', place: '郾城', area: 'china', location: [114.01, 33.58],
        title: '岳飞所部在郾城击退金军',
        detail: '宋金在河南多地交战。岳飞驻军郾城，其部击退进攻的金军。此后宋廷召回北进的各路部队。',
        source: '香港教育局 · 郾城之战', sourceUrl: 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/chinese-history/war5.pdf#page=13',
      },
      {
        id: 'shaoxing-peace', phase: '和议', place: '临安',
        chronicleTitle: '宋金议定绍兴和议',
      },
    ],
  },
  {
    id: 'genpei-war', name: '源平战争', nodes: [
      {
        id: 'genpei-ichinotani', year: 1184, phase: '转折', place: '一之谷', area: 'eastasia', location: [135.106, 34.636],
        title: '源氏在一之谷击败平氏',
        detail: '平氏试图重返京都，在摄津福原一带布阵。一之谷战败后，平氏将主要据点移至四国屋岛。',
        locationNote: '战事横跨今神户市沿海，标记取须磨一之谷附近。',
        source: '兵库县立历史博物馆 · 一之谷', sourceUrl: 'https://rekihaku.pref.hyogo.lg.jp/digital_museum/trip/road_sanyou/ichinotani/',
      },
      {
        id: 'genpei-yashima', year: 1185, phase: '会战', place: '屋岛', area: 'eastasia', location: [134.11, 34.36],
        title: '源义经占领屋岛',
        detail: '源义经率军抵达赞岐后，平氏撤离在屋岛的据点，继续向濑户内海西部退去。',
        source: '香川县观光协会 · 源平合战中的屋岛', sourceUrl: 'https://www.my-kagawa.jp/feature/yashima/genpei',
      },
      {
        id: 'genpei-dannoura', year: 1185, phase: '结束', place: '坛之浦', area: 'eastasia', location: [130.96, 33.964],
        title: '坛之浦海战结束源平战争',
        detail: '源义经率领的源氏军队在关门海峡获胜。安德天皇身亡，掌握朝政的平氏集团覆灭。',
        source: '日本国土交通省 · 坛之浦之战', sourceUrl: 'https://www.pa.qsr.mlit.go.jp/kanmon/100nen/fall_of_Heike.html',
      },
    ],
  },
  {
    id: 'mongol-song-war', name: '蒙古、元与南宋的战争', nodes: [
      {
        id: 'diaoyucheng-mongke', year: 1259, phase: '转折', place: '合州钓鱼城', area: 'china', location: [106.31, 30],
        title: '蒙哥在围攻钓鱼城期间去世',
        detail: '蒙古大汗蒙哥在四川战场去世，围城的蒙古军队随后撤离。汗位继承问题改变了蒙古对宋战争的进程。',
        locationNote: '地图标记合州钓鱼城，蒙哥去世的具体地点与死因有不同记载。',
        source: '中国社会科学网 · 宋蒙战争与钓鱼城考古', sourceUrl: 'https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221010_5546122.shtml',
      },
      {
        id: 'xiangyang-submission', year: 1273, phase: '襄樊失守', place: '襄阳', area: 'china', location: [112.144, 32.015],
        title: '襄阳守将吕文焕降元',
        detail: '樊城失守后，长期被围的襄阳投降。汉水中游的南宋防线崩溃，元军获得向长江流域推进的通道。',
        source: '湖北日报 · 襄阳保卫战', sourceUrl: 'https://news.hubeidaily.net/pc/c_2111904.html',
      },
      {
        id: 'linan-submission', year: 1276, phase: '都城易手', place: '临安', area: 'china', location: [120.17, 30.21],
        title: '宋恭帝在临安降元',
        detail: '元军迫近临安，宋廷投降，宋恭帝随后被送往北方。南宋其他宗室和臣民在东南沿海继续抵抗。',
        source: '澳门文化局《文化杂志》· 宋元崖山之战', sourceUrl: 'https://www.icm.gov.mo/rc/viewer/pdfViewerParts/10048/3428#page=1',
      },
      {
        id: 'song-yamen', phase: '结束', place: '崖山海域',
        chronicleTitle: '崖山海战后南宋覆亡',
      },
    ],
  },
  {
    id: 'dai-viet-mongol-wars', name: '大越陈朝抗蒙元战争', nodes: [
      {
        id: 'dong-bo-dau', year: 1258, phase: '第一次入侵', place: '升龙东步头', area: 'eastasia', location: [105.85, 21.048],
        title: '陈朝军在东步头反攻',
        detail: '蒙古军进入升龙后，陈朝军队在红河畔的东步头反攻。蒙古军撤出，陈朝恢复对都城的控制。',
        locationNote: '东步头是升龙附近的旧河港，地图定位今河内红河岸边。',
        source: '越南国家历史博物馆 · 白藤江胜利学术研讨', sourceUrl: 'https://vnmh.com.vn/vi/Articles/1508/51869/hoi-thao-khoa-hoc-725-nam-chien-thang-bach-djang.html',
      },
      {
        id: 'chuong-duong', year: 1285, phase: '第二次入侵', place: '章阳渡', area: 'eastasia', location: [105.91, 20.83],
        title: '陈光启等在章阳渡取胜',
        detail: '陈朝军在红河沿线反攻。章阳渡等地的胜利使陈朝得以收复升龙，元军随后撤出。',
        locationNote: '古渡口位于今河内常信地区，标记表示章阳沿河一带。',
        source: '越南国家历史博物馆 · 陈光启', sourceUrl: 'https://baotanglichsu.vn/VI/Articles/3098/17651/chieu-minh-vuong-tran-quang-khai.html',
      },
      {
        id: 'tran-bach-dang', year: 1288, phase: '决战', place: '白藤江', area: 'eastasia', location: [106.81, 20.95],
        title: '陈国峻在白藤江击败元军水师',
        detail: '陈国峻率领的陈朝军队在白藤江获胜。元军从大越撤出，陈朝得以延续。',
        locationNote: '地图标记白藤江下游河段，历次考古发现分布在河网内多处。',
        source: '越南国家历史博物馆 · 白藤江遗存', sourceUrl: 'https://baotanglichsu.vn/en/Articles/1005/28187/bach-dang-wooden-stakes.html',
      },
    ],
  },
  {
    id: 'lam-son-uprising', name: '蓝山起义', nodes: [
      {
        id: 'le-loi-lam-son', year: 1418, phase: '爆发', place: '蓝山', area: 'eastasia', location: [105.414, 19.924],
        title: '黎利在蓝山举兵',
        detail: '黎利在清化蓝山号召起兵反抗明廷统治。此后各地力量陆续加入，起义逐渐由清化扩展到更广地区。',
        source: '越南国家历史博物馆 · 蓝京与黎氏开国', sourceUrl: 'https://baotanglichsu.vn/VI/Articles/3091/76211/du-xuan-lam-kinh-ve-mien-djia-linh-tri-an-bac-khai-quoc.html',
      },
      {
        id: 'lam-son-chi-lang', year: 1427, phase: '转折', place: '支棱关', area: 'eastasia', location: [106.54, 21.64],
        title: '支棱之战后，明朝援军受挫',
        detail: '明朝为东关派出援军。柳升在支棱一带战死，援军随后相继受挫，驻东关的明军处境更加孤立。',
        locationNote: '标记为今谅山省支棱关所在山谷。',
        source: '越南国家历史博物馆 · 东关会盟', sourceUrl: 'https://baotanglichsu.vn/vi/Articles/2002/68094/ngay-10-12-1427-hoi-the-djong-quan-ket-thuc-thang-loi-cuoc-khang-chien-chong-quan-minh.html',
      },
      {
        id: 'lam-son-dong-quan', year: 1427, phase: '和议', place: '东关', area: 'eastasia', location: [105.845, 21.03],
        title: '黎利与王通在东关会盟',
        detail: '黎利与明将王通达成协议，明军获准撤离。次年剩余明军撤回，黎利在升龙即位。',
        locationNote: '会盟在今河内的东关城外举行，标记表示旧城附近。',
        source: '越南国家历史博物馆 · 东关会盟', sourceUrl: 'https://baotanglichsu.vn/vi/Articles/2002/68094/ngay-10-12-1427-hoi-the-djong-quan-ket-thuc-thang-loi-cuoc-khang-chien-chong-quan-minh.html',
      },
    ],
  },
  {
    id: 'egypt-hatti-syria', name: '埃及与赫梯争夺叙利亚', nodes: [
      {
        id: 'qadesh-ramesses', year: -1274, phase: '会战', place: '卡迭石一带', area: 'westasia', location: [36.519, 34.558],
        title: '拉美西斯二世与赫梯军在卡迭石交战',
        detail: '埃及和赫梯为控制叙利亚的城邦而交战。埃及王室在神庙铭文中宣扬法老获胜，但卡迭石仍在赫梯的势力范围内。',
        dateNote: '埃及铭文系于拉美西斯二世在位第五年。地图采用常见换算约公元前1274年。',
        locationNote: '古城通常认作今叙利亚的泰勒内比曼德，标记表示奥龙特斯河边的战场一带。',
        source: '福特汉姆大学古代史料库 · 卡迭石战役', sourceUrl: 'https://sourcebooks.fordham.edu/ancient/1294BC-egypt-kadesh.asp',
      },
      {
        id: 'pi-ramesses-treaty', year: -1259, phase: '和约', place: '皮拉美西斯', area: 'nile', location: [31.83, 30.8],
        title: '赫梯使者把和约文本送到埃及王都',
        detail: '赫梯王哈图西里三世向拉美西斯二世派遣使者，双方约定和平与互助。埃及王廷接到文本的地点是尼罗河三角洲的王都，条约后来也刻在卡纳克神庙等处。',
        dateNote: '条约记为拉美西斯二世在位第二十一年，地图采用约公元前1259年。',
        locationNote: '皮拉美西斯遗址在今坎提尔一带。标记定位使节抵达的城市，宫殿中接见的具体位置未详。',
        source: '彼得·布兰德 · 《拉美西斯二世》', sourceUrl: 'https://www.jstor.org/stable/jj.890651',
      },
    ],
  },
  {
    id: 'alexander-persian-campaign', name: '亚历山大征服波斯帝国', nodes: [
      {
        id: 'alexander-granicus', year: -334, phase: '会战', place: '格拉尼库斯河一带', area: 'westasia', location: [27.03, 40.4],
        title: '亚历山大在格拉尼库斯河击败波斯军',
        detail: '马其顿军渡海进入小亚细亚，在格拉尼库斯河与波斯总督的军队交战。此后，小亚细亚西部多座城市相继转入亚历山大控制。',
        locationNote: '河道通常认作今土耳其比加河，标记表示下游河谷。',
        source: '剑桥大学出版社 · 《亚历山大的征服》年表', sourceUrl: 'https://assets.cambridge.org/97811076/45394/frontmatter/9781107645394_frontmatter.pdf#page=11',
      },
      {
        id: 'alexander-issus', year: -333, phase: '转折', place: '伊苏斯一带', area: 'westasia', location: [36.16, 36.86],
        title: '大流士三世在伊苏斯失利',
        detail: '大流士三世亲自领军与亚历山大交战，败后撤走。亚历山大继续南下，腓尼基沿岸与埃及随后失去波斯的保护。',
        locationNote: '战场在今伊斯肯德伦湾附近，古代皮纳鲁斯河与现代河流的对应有不同考证。',
        source: '剑桥大学出版社 · 《亚历山大的征服》年表', sourceUrl: 'https://assets.cambridge.org/97811076/45394/frontmatter/9781107645394_frontmatter.pdf#page=11',
      },
      {
        id: 'alexander-gaugamela', year: -331, phase: '转折', place: '高加米拉一带', area: 'westasia', location: [43.49, 36.58],
        title: '亚历山大在高加米拉击败大流士三世',
        detail: '马其顿军在阿尔贝拉附近获胜，大流士三世逃离。巴比伦随即向亚历山大投降，波斯帝国的主要王都陆续易手。',
        locationNote: '古战场在今伊拉克北部，具体位置有争议。标记取常见推定的泰勒戈梅勒一带。',
        source: '《遥感》· 高加米拉战场地点考证', sourceUrl: 'https://www.mdpi.com/2072-4292/13/5/904',
      },
      {
        id: 'alexander-persepolis', year: -330, phase: '王朝覆亡', place: '波斯波利斯', area: 'westasia', location: [52.89, 29.93],
        title: '亚历山大占领波斯波利斯',
        detail: '亚历山大进入阿契美尼德王室的礼仪中心。宫殿群随后遭焚，大流士三世也在这一年死于东逃途中，阿契美尼德王朝终结。',
        source: '剑桥大学出版社 · 《亚历山大的征服》年表', sourceUrl: 'https://assets.cambridge.org/97811076/45394/frontmatter/9781107645394_frontmatter.pdf#page=11',
      },
    ],
  },
  {
    id: 'octavian-antony-war', name: '屋大维与安东尼的内战', nodes: [
      {
        id: 'rome-declares-cleopatra', year: -32, phase: '宣战', place: '罗马', area: 'europe', location: [12.48, 41.89],
        title: '罗马对克娄巴特拉宣战',
        detail: '屋大维推动罗马向埃及女王宣战。宣战把女王列为公开的敌人，实际对立也包括掌握罗马东部军队的安东尼。',
        source: '芝加哥大学古典文献库 · 卡西乌斯·狄奥《罗马史》第五十卷', sourceUrl: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/50%2A.html',
      },
      {
        id: 'actium-engagement', year: -31, phase: '转折', place: '阿克提乌姆近海', area: 'europe', location: [20.75, 38.94],
        title: '屋大维一方在阿克提乌姆海战获胜',
        detail: '希腊西岸的海战使形势倒向屋大维，安东尼与克娄巴特拉撤回埃及。罗马东西两方的对峙进入最后阶段。',
        locationNote: '标记在阿姆布拉基亚湾口外，表示海战发生的水域。',
        source: '华威大学古典学系 · 克娄巴特拉时代史料指南', sourceUrl: 'https://warwick.ac.uk/fac/arts/classics/warwickclassicsnetwork/stoa/anchist/gcse/cleopatra/teachersguide/',
      },
      {
        id: 'octavian-alexandria', year: -30, phase: '结束', place: '亚历山大里亚', area: 'nile', location: [29.9, 31.2],
        title: '屋大维进入亚历山大里亚',
        detail: '屋大维进入埃及王都，安东尼和克娄巴特拉相继死亡。托勒密王朝结束，埃及并入罗马统治。',
        source: '华威大学古典学系 · 克娄巴特拉时代史料指南', sourceUrl: 'https://warwick.ac.uk/fac/arts/classics/warwickclassicsnetwork/stoa/anchist/gcse/cleopatra/teachersguide/',
      },
    ],
  },
  {
    id: 'vandalic-war', name: '东罗马与汪达尔王国的战争', nodes: [
      {
        id: 'belisarius-africa-expedition', year: 533, phase: '出征', place: '君士坦丁堡', area: 'europe', location: [28.98, 41.01],
        title: '贝利撒留率北非远征军启程',
        detail: '查士丁尼派出贝利撒留，自首都经地中海前往北非。汪达尔王室的政变为帝国干预提供了理由。',
        source: '剑桥古代史 · 北非的拜占庭征服与统治', sourceUrl: 'https://www.columbia.edu/itc/history/conant/cameron_vandal.pdf#page=5',
      },
      {
        id: 'belisarius-carthage', year: 533, phase: '转折', place: '迦太基', area: 'africa', location: [10.32, 36.85],
        title: '贝利撒留进入迦太基',
        detail: '东罗马军占领汪达尔王国的首都。盖利默退入内陆，东罗马开始在迦太基重建帝国的行政机构。',
        source: '剑桥古代史 · 北非的拜占庭征服与统治', sourceUrl: 'https://www.columbia.edu/itc/history/conant/cameron_vandal.pdf#page=5',
      },
      {
        id: 'vandal-triumph', year: 534, phase: '战后', place: '君士坦丁堡 · 竞技场', area: 'europe', location: [28.975, 41.006],
        title: '贝利撒留携汪达尔末王返回君士坦丁堡',
        detail: '盖利默投降后被带回东罗马首都。查士丁尼在竞技场接见凯旋队伍，北非汪达尔王国的覆亡由此在帝都公开展示。',
        source: '芝加哥大学古典文献库 · 普罗科皮乌斯《战争史》', sourceUrl: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Procopius/Wars/4B%2A.html',
      },
    ],
  },
  {
    id: 'norman-conquest-england', name: '诺曼征服英格兰', nodes: [
      {
        id: 'william-pevensey', year: 1066, phase: '登陆', place: '佩文西湾', area: 'europe', location: [0.34, 50.82],
        title: '诺曼公爵威廉在佩文西登陆',
        detail: '威廉带领军队渡过英吉利海峡，在英格兰南岸登陆。他对英格兰王位的主张由此演变为对哈罗德二世的直接挑战。',
        locationNote: '十一世纪海岸线有别于今天，标记位于佩文西城堡附近的旧海湾。',
        source: '英格兰遗产委员会 · 佩文西城堡史', sourceUrl: 'https://www.english-heritage.org.uk/visit/places/pevensey-castle/history',
      },
      {
        id: 'william-hastings', year: 1066, phase: '转折', place: '黑斯廷斯战场（今巴特尔）', area: 'europe', location: [0.486, 50.91],
        title: '威廉在黑斯廷斯击败哈罗德二世',
        detail: '十月，英格兰国王哈罗德二世在战斗中阵亡。威廉的军队随即向英格兰政治中心伦敦推进。',
        source: '英格兰遗产委员会 · 黑斯廷斯之战之后', sourceUrl: 'https://www.english-heritage.org.uk/learn/histories/1066-and-the-norman-conquest/after-the-battle/',
      },
      {
        id: 'william-westminster', year: 1066, phase: '加冕', place: '威斯敏斯特教堂', area: 'europe', location: [-0.1275, 51.499],
        title: '威廉在威斯敏斯特加冕',
        detail: '圣诞节，威廉在伦敦附近的威斯敏斯特教堂加冕为英格兰国王。诺曼王朝由此建立，各地反抗仍持续数年。',
        source: '英国王室 · 征服者威廉', sourceUrl: 'https://www.royal.uk/william-the-conqueror',
      },
    ],
  },
  {
    id: 'first-crusade', name: '第一次十字军东征', nodes: [
      {
        id: 'urban-clermont', year: 1095, phase: '号召', place: '克莱芒', area: 'europe', location: [3.086, 45.778],
        title: '乌尔班二世在克莱芒号召东征',
        detail: '教宗在法国中部召开会议并号召武装远征，前往地中海东岸。这一呼吁促成西欧多地陆续组织东征队伍。',
        source: '劳特利奇中世纪史料库 · 十字军东征年表', sourceUrl: 'https://routledgetextbooks.com/textbooks/medievalportal/9781405872935.php',
      },
      {
        id: 'nicaea-surrender', year: 1097, phase: '易手', place: '尼西亚', area: 'westasia', location: [29.72, 40.43],
        title: '尼西亚向拜占庭方面投降',
        detail: '六月，鲁姆苏丹国原先的都城在十字军与拜占庭方面围攻后投降，由拜占庭接管。东征队伍继续向小亚细亚内陆前进。',
        source: '劳特利奇中世纪史料库 · 十字军东征年表', sourceUrl: 'https://routledgetextbooks.com/textbooks/medievalportal/9781405872935.php',
      },
      {
        id: 'antioch-1098', year: 1098, phase: '转折', place: '安条克', area: 'westasia', location: [36.16, 36.2],
        title: '十字军占领安条克',
        detail: '六月，十字军在长期围城后夺取安条克，并抵抗随后到来的援军。以这座城市为中心的安条克公国逐渐形成。',
        source: '劳特利奇中世纪史料库 · 十字军东征年表', sourceUrl: 'https://routledgetextbooks.com/textbooks/medievalportal/9781405872935.php',
      },
      {
        id: 'jerusalem-1099', phase: '陷落', place: '耶路撒冷',
        chronicleTitle: '第一次十字军攻占耶路撒冷',
      },
    ],
  },
  {
    id: 'third-crusade', name: '第三次十字军东征', nodes: [
      {
        id: 'saladin-hattin', year: 1187, phase: '背景', place: '哈丁角', area: 'westasia', location: [35.46, 32.8],
        title: '萨拉丁在哈丁击败耶路撒冷王国军队',
        detail: '萨拉丁的军队在加利利湖西侧获胜，耶路撒冷国王居伊被俘。王国迅速失去多个城市，战局引起西欧关注。',
        source: '剑桥大学出版社 · 《十字军东征文学指南》年表', sourceUrl: 'https://assets.cambridge.org/97811084/74511/frontmatter/9781108474511_frontmatter.pdf#page=13',
      },
      {
        id: 'saladin-jerusalem', year: 1187, phase: '导火索', place: '耶路撒冷', area: 'westasia', location: [35.23, 31.78],
        title: '耶路撒冷向萨拉丁投降',
        detail: '十月，萨拉丁接收耶路撒冷，结束该城自1099年以来的十字军统治。收复耶路撒冷成为新一轮欧洲远征的目标。',
        source: '剑桥大学出版社 · 《十字军东征文学指南》年表', sourceUrl: 'https://assets.cambridge.org/97811084/74511/frontmatter/9781108474511_frontmatter.pdf#page=13',
      },
      {
        id: 'acre-1191', year: 1191, phase: '转折', place: '阿卡', area: 'westasia', location: [35.069, 32.922],
        title: '阿卡守军向十字军投降',
        detail: '在长期围城后，阿卡守军向十字军投降。法王腓力二世和英王理查一世都曾参与围城，这座港口成为十字军控制海岸的重要据点。',
        source: '耶鲁大学出版社 · 阿卡之围', sourceUrl: 'https://yalebooks.yale.edu/2020/04/14/the-siege-of-acre/',
      },
      {
        id: 'richard-ends-crusade', year: 1192, phase: '结束', place: '阿卡港', area: 'westasia', location: [35.07, 32.92],
        title: '休战后理查一世从阿卡启程归国',
        detail: '理查与萨拉丁通过使者达成休战。耶路撒冷留在萨拉丁的统治下，基督徒获准朝圣。十月，理查从阿卡离开东方。',
        source: '福特汉姆大学中世纪史料库 · 理查与萨拉丁议和', sourceUrl: 'https://sourcebooks.web.fordham.edu/source/1192peace.asp',
      },
    ],
  },
  {
    id: 'wars-of-the-roses', name: '英格兰玫瑰战争', nodes: [
      {
        id: 'first-st-albans', year: 1455, phase: '爆发', place: '圣奥尔本斯', area: 'europe', location: [-0.338, 51.751],
        title: '约克公爵在圣奥尔本斯击败王军',
        detail: '约克派在城中击败亨利六世一方，国王落入对手之手。这场战斗通常被视为玫瑰战争的开端。',
        source: '英国国家档案馆 · 玫瑰战争', sourceUrl: 'https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/medieval/the-wars-of-the-roses/',
      },
      {
        id: 'battle-bosworth', year: 1485, phase: '王朝更替', place: '博斯沃思原野', area: 'europe', location: [-1.44, 52.578],
        title: '亨利·都铎在博斯沃思获胜',
        detail: '理查三世在莱斯特郡战场阵亡，亨利·都铎取得王位，成为亨利七世。都铎王朝建立后仍须面对王位竞争者。',
        source: '英国国家彩票遗产基金 · 博斯沃思战场考古', sourceUrl: 'https://www.heritagefund.org.uk/news/true-location-bosworth-battlefield-pinpointed',
      },
      {
        id: 'battle-stoke-field', year: 1487, phase: '结束', place: '斯托克原野', area: 'europe', location: [-0.89, 53.032],
        title: '都铎王军在斯托克原野获胜',
        detail: '约克派残部拥立冒称王位继承人的兰伯特·西姆内尔。王军在诺丁汉郡获胜，这一役通常被视为玫瑰战争最后一场大会战。',
        source: '诺丁汉郡议会 · 斯托克原野会战', sourceUrl: 'https://www.nottinghamshire.gov.uk/culture-leisure/heritage/battle-of-stoke-field',
      },
    ],
  },
  {
    id: 'constantinople-1453', name: '奥斯曼攻取君士坦丁堡', nodes: [
      {
        id: 'rumeli-fortress', year: 1452, phase: '围城前夕', place: '博斯普鲁斯海峡 · 鲁梅利堡', area: 'europe', location: [29.056, 41.085],
        title: '奥斯曼在博斯普鲁斯海峡修建鲁梅利堡',
        detail: '穆罕默德二世下令在海峡欧洲一岸筑堡。君士坦丁堡与黑海间的通航自此更受奥斯曼控制。',
        source: '土耳其博物馆 · 鲁梅利堡博物馆', sourceUrl: 'https://turkishmuseums.kprod.kultur.gov.tr/museum/detail/2077-istanbul-rumeli-hisari-fortress/2077/4',
      },
      {
        id: 'conquest-constantinople', phase: '陷落', place: '君士坦丁堡',
        chronicleTitle: '君士坦丁堡易主',
      },
    ],
  },
  {
    id: 'piye-egypt-campaign', name: '库施王皮耶北征埃及', nodes: [
      {
        id: 'piye-hermopolis', year: -728, phase: '受降', place: '赫尔莫波利斯', area: 'nile', location: [30.8, 27.78],
        title: '赫尔莫波利斯向皮耶投降',
        detail: '库施王皮耶沿尼罗河北进。在他自己的《胜利碑》中，当地君主尼姆洛特接受了皮耶的权威；皮耶进城参拜当地神庙。',
        dateNote: '《胜利碑》用库施王在位年纪时。折算为公元纪年有不同意见，此处按约公元前728年排列同一次北征的节点。',
        source: '《皮耶胜利碑》· 里特纳译文', sourceUrl: 'https://www.attalus.org/egypt/piye.html',
      },
      {
        id: 'piye-memphis', year: -728, phase: '转折', place: '孟斐斯', area: 'nile', location: [31.25, 29.85],
        title: '皮耶占领孟斐斯',
        detail: '孟斐斯是进入尼罗河三角洲的重镇。《胜利碑》记载，皮耶占领这座城市后进入卜塔神庙献祭。',
        dateNote: '《胜利碑》用库施王在位年纪时。折算为公元纪年有不同意见，此处按约公元前728年排列同一次北征的节点。',
        source: '《皮耶胜利碑》· 里特纳译文', sourceUrl: 'https://www.attalus.org/egypt/piye.html',
      },
      {
        id: 'piye-heliopolis', year: -728, phase: '巩固', place: '赫利奥波利斯', area: 'nile', location: [31.31, 30.13],
        title: '皮耶在赫利奥波利斯礼拜太阳神',
        detail: '孟斐斯易手后，皮耶继续北行，在太阳神圣地举行王室祭礼。碑文以这些礼仪申明库施统治者在埃及的王权。',
        dateNote: '《胜利碑》用库施王在位年纪时。折算为公元纪年有不同意见，此处按约公元前728年排列同一次北征的节点。',
        source: '《皮耶胜利碑》· 里特纳译文', sourceUrl: 'https://www.attalus.org/egypt/piye.html',
      },
    ],
  },
  {
    id: 'kush-roman-border-war', name: '库施与罗马的尼罗河边境战争', nodes: [
      {
        id: 'kush-syene', year: -25, phase: '爆发', place: '塞恩（今阿斯旺）', area: 'nile', location: [32.9, 24.09],
        title: '库施军进入罗马埃及南部的塞恩',
        detail: '库施军进抵第一瀑布一带，一度占领塞恩和邻近岛屿。罗马并入埃及之后建立的南部驻防受到挑战。',
        dateNote: '古代作者依其他战事交代先后，现代研究常将此次入侵系于公元前25年至前24年，取前25年。',
        source: '布里尔出版社 · 希腊化时期的女王与库施战争', sourceUrl: 'https://research-portal.uu.nl/files/189286057/9789004534513-BP000003.pdf#page=16',
      },
      {
        id: 'kush-primis', year: -23, phase: '边境争夺', place: '普里米斯（今伊布里姆堡）', area: 'nile', location: [31.99, 22.65],
        title: '罗马军驻守普里米斯',
        detail: '罗马埃及总督佩特罗尼乌斯在尼罗河上的普里米斯设防。当地保存了短期罗马驻军留下的实物，之后又回到库施控制之下。',
        dateNote: '罗马驻守堡垒通常定在公元前一世纪20年代末的战事期间，以约前23年代表这个阶段。',
        source: '伦敦大学学院埃及学资料库 · 普里米斯', sourceUrl: 'https://www.ucl.ac.uk/museums-static/digitalegypt/qasr/index.html',
      },
      {
        id: 'kush-samos', year: -20, phase: '和议', place: '萨摩斯岛', area: 'europe', location: [26.94, 37.69],
        title: '库施使者在萨摩斯与奥古斯都议和',
        detail: '库施使者跨越地中海，面见正在萨摩斯的奥古斯都。谈判使库施免于此前提出的贡赋，也为尼罗河边境带来长期稳定。',
        dateNote: '和议在公元前21年至前20年的冬季举行，两年跨界，此处取前20年。',
        locationNote: '史料定位到萨摩斯岛，标记取古城一带，具体会谈场所未详。',
        source: '日内瓦大学学术档案 · 罗马埃及的南部边界', sourceUrl: 'https://access.archive-ouverte.unige.ch/access/metadata/8864cd30-9da3-43cb-8ba8-01533c04d188/download#page=9',
      },
    ],
  },
  {
    id: 'quirigua-copan-conflict', name: '基里瓜摆脱科潘统治', nodes: [
      {
        id: 'quirigua-accession', year: 724, phase: '缘起', place: '基里瓜', area: 'northamerica', location: [-89.04, 15.27],
        title: '卡克·蒂利乌在科潘王扶持下即位',
        detail: '基里瓜的铭文追述，卡克·蒂利乌·昌·约帕特在科潘王主持下取得王位。彼时莫塔瓜河谷的这座城仍处于科潘影响下。',
        source: '沙勒、特拉克斯勒《科潘与基里瓜》', sourceUrl: 'https://bazhum.muzhp.pl/media/texts/contributions-in-new-world-archaeology/2012-tom-4/contributions_in_new_world_archaeology-r2012-t4-s141-158.pdf#page=13',
      },
      {
        id: 'quirigua-calakmul-visit', year: 736, phase: '外交', place: '基里瓜', area: 'northamerica', location: [-89.04, 15.27],
        title: '基里瓜接待卡拉克穆尔来客',
        detail: '据基里瓜后立的石碑，卡拉克穆尔的瓦马乌·卡维尔到访当地。这次接触留下了基里瓜与科潘之外的玛雅强权来往的记录。',
        source: '沙勒、特拉克斯勒《科潘与基里瓜》', sourceUrl: 'https://bazhum.muzhp.pl/media/texts/contributions-in-new-world-archaeology/2012-tom-4/contributions_in_new_world_archaeology-r2012-t4-s141-158.pdf#page=13',
      },
      {
        id: 'quirigua-copan-break', year: 738, phase: '转折', place: '基里瓜', area: 'northamerica', location: [-89.04, 15.27],
        title: '科潘王在基里瓜被处死',
        detail: '基里瓜俘获科潘的第十三位君主，并在自己的都城将其处死。两座玛雅城市的权力关系随之逆转，基里瓜开始以独立王权营建纪念碑。',
        locationNote: '石碑记载了处死地点的古名。地图取基里瓜遗址，仪式的具体位置仍有待考证。',
        source: '《莫利的考古日记》· 基里瓜发掘史', sourceUrl: 'https://www.mesoweb.org/publications/Morley/Morley_Diaries_Quirigua.pdf#page=11',
      },
    ],
  },
  {
    id: 'mongol-khwarazm', name: '蒙古西征花剌子模', nodes: [
      {
        id: 'khwarazm-otrar', year: 1218, phase: '导火索', place: '讹答剌', area: 'centralasia', location: [68.3, 42.85],
        title: '蒙古商队在讹答剌遇害',
        detail: '花剌子模的边城长官杀害了从蒙古一方到来的商人。随后交涉破裂，第二年蒙古军开始大规模西征。',
        source: '《伊朗百科全书》· 讹答剌', sourceUrl: 'https://www.iranicaonline.org/articles/otrar/',
      },
      {
        id: 'khwarazm-bukhara', year: 1220, phase: '陷落', place: '不花剌（今布哈拉）', area: 'centralasia', location: [64.42, 39.77],
        title: '成吉思汗进入不花剌',
        detail: '成吉思汗亲率部众抵达河中重镇不花剌，城内守军随后也告失败。河中城市成为此轮西征的中心。',
        source: '牛津学术文库 · 蒙古统治下的布哈拉', sourceUrl: 'https://academic.oup.com/edited-volume/61799/chapter-abstract/546330701',
      },
      {
        id: 'khwarazm-samarkand', year: 1220, phase: '陷落', place: '撒马尔罕', area: 'centralasia', location: [66.99, 39.67],
        title: '蒙古军攻占撒马尔罕',
        detail: '不花剌失守后，成吉思汗转向撒马尔罕，花剌子模在河中的另一处统治中心也落入蒙古军之手。',
        source: '《剑桥蒙古帝国史》· 成吉思汗西征', sourceUrl: 'https://api.pageplace.de/preview/DT0400.9781009301985_A49234927/preview-9781009301985_A49234927.pdf#page=66',
      },
      {
        id: 'khwarazm-gurganj', year: 1221, phase: '政权中心陷落', place: '玉龙杰赤（今库尼亚乌尔根奇）', area: 'centralasia', location: [59.14, 42.33],
        title: '蒙古军攻陷花剌子模旧都玉龙杰赤',
        detail: '阿姆河下游的王朝旧都经历围困后陷落。花剌子模丧失河中和故都，札兰丁随后仍在其他地区抵抗蒙古军。',
        source: '《伊朗百科全书》· 札兰丁', sourceUrl: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsahi-mengbirni/',
      },
      {
        id: 'khwarazm-parwan', year: 1221, phase: '会战', place: '八鲁湾（帕尔旺一带）', area: 'centralasia', location: [69.17, 35.02],
        title: '札兰丁在八鲁湾击败蒙古军',
        detail: '花剌子模沙阿札兰丁在今阿富汗境内重新集结部众，取得一次对蒙古军的胜利。此后他仍被迫退向印度河。',
        locationNote: '中世纪八鲁湾的具体战场未能精确复原，标记取今帕尔旺省恰里卡尔一带。',
        source: '《伊朗百科全书》· 札兰丁', sourceUrl: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsahi-mengbirni/',
      },
    ],
  },
  {
    id: 'ethiopia-adal-war', name: '埃塞俄比亚与阿达尔战争', nodes: [
      {
        id: 'adal-shimbra', year: 1529, phase: '转折', place: '欣布拉库雷一带', area: 'africa', location: [39.1, 8.58],
        title: '阿达尔在欣布拉库雷获胜',
        detail: '艾哈迈德·伊本·易卜拉欣领导的阿达尔军击败埃塞俄比亚王国军队，进而向高原腹地扩张。',
        locationNote: '战场在今亚的斯亚贝巴东南，标记取莫焦附近的地区。',
        source: '美国国会图书馆 · 《埃塞俄比亚国别研究》', sourceUrl: 'https://tile.loc.gov/storage-services/master/frd/frdcstdy/et/ethiopiacountrys00ofca_0/ethiopiacountrys00ofca_0.pdf#page=59',
      },
      {
        id: 'adal-wofla', year: 1542, phase: '会战', place: '沃夫拉一带', area: 'africa', location: [39.53, 12.53],
        title: '阿达尔在沃夫拉击败葡萄牙援军',
        detail: '受埃塞俄比亚方面邀请而来的葡萄牙军队在沃夫拉失利，其指挥者克里斯托旺·达·伽马遇害。部分幸存者随后投奔埃塞俄比亚国王。',
        locationNote: '沃夫拉是今提格雷南部的一片地区，标记取阿尚吉湖附近。',
        source: '埃塞俄比亚教育部 · 九年级历史教科书', sourceUrl: 'https://anrseb.gov.et/wp-content/uploads/New_Text_Books/Grade9/G9-History-STB-2023-ANRSEB.pdf#page=137',
      },
      {
        id: 'adal-wayna-daga', year: 1543, phase: '转折', place: '塔纳湖北部一带', area: 'africa', location: [37.45, 12.28],
        title: '埃塞俄比亚与葡萄牙联军在塔纳湖一带获胜',
        detail: '国王格拉沃德沃斯联合葡萄牙援军击败阿达尔军，艾哈迈德阵亡。其在埃塞俄比亚高原的大规模征服随之瓦解。',
        locationNote: '会战称为韦纳达加之战。不同史家对确切战场有分歧，标记取塔纳湖北岸附近的登比亚地区。',
        source: '埃塞俄比亚教育部 · 十一年级历史教科书', sourceUrl: 'https://mettu.et/wp-content/uploads/2025/01/G11-History-STB-2023-web.pdf#page=198',
      },
    ],
  },
  {
    id: 'mughal-sur-contest', name: '莫卧儿与苏尔王朝争夺北印度', nodes: [
      {
        id: 'sur-chausa', year: 1539, phase: '会战', place: '乔萨', area: 'southasia', location: [83.9, 25.51],
        title: '舍尔汗在乔萨击败胡马雍',
        detail: '莫卧儿君主胡马雍在乔萨战败，逃离战场。舍尔汗的胜利动摇了莫卧儿在北印度的统治。',
        source: '印度国家开放学校 · 莫卧儿政权的建立', sourceUrl: 'https://digital.nios.ac.in/content/315en/315_History_Eng_Lesson10.pdf#page=6',
      },
      {
        id: 'sur-kannauj', year: 1540, phase: '易代', place: '曲女城一带（今卡瑙杰）', area: 'southasia', location: [79.92, 27.03],
        title: '舍尔沙在曲女城附近再次击败胡马雍',
        detail: '胡马雍的军队再度失利，德里和阿格拉由苏尔王朝掌控。胡马雍开始了长达多年的流亡。',
        locationNote: '史籍又称此役为比尔格拉姆之战，标记取卡瑙杰附近的恒河沿岸。',
        source: '印度国家开放学校 · 莫卧儿政权的建立', sourceUrl: 'https://digital.nios.ac.in/content/315en/315_History_Eng_Lesson10.pdf#page=6',
      },
      {
        id: 'sur-delhi-restoration', year: 1555, phase: '复位', place: '德里', area: 'southasia', location: [77.22, 28.64],
        title: '胡马雍重返德里',
        detail: '莫卧儿部众在西尔欣德击败苏尔王朝的一支军队后，胡马雍于七月进入德里。他在失去北印度统治十五年后复位。',
        source: '《伊朗百科全书》· 胡马雍', sourceUrl: 'https://www.iranicaonline.org/articles/homayun-padesah/',
      },
    ],
  },
  {
    id: 'vilcabamba-resistance', name: '印加人的比尔卡班巴抵抗', nodes: [
      {
        id: 'manco-yucay', year: 1536, phase: '起事', place: '尤凯谷地', area: 'andes', location: [-72.08, -13.32],
        title: '曼科·印卡在尤凯谷地召集抵抗力量',
        detail: '脱离西班牙人的控制后，曼科·印卡在库斯科以北的谷地召集支持者。当地领袖和来自安第斯各地的人马加入反抗。',
        locationNote: '召集活动涉及整段谷地，标记取尤凯聚落一带。',
        source: '《秘鲁：人与历史》第二卷', sourceUrl: 'https://fundacionbbva.pe/wp-content/uploads/2016/04/libro_000050-1.pdf#page=360',
      },
      {
        id: 'manco-cusco-siege', year: 1536, phase: '围城', place: '库斯科', area: 'andes', location: [-71.98, -13.52],
        title: '印加军围攻库斯科',
        detail: '来自不同地区的印加军队向库斯科集结，围困驻城的西班牙人及其盟友。库斯科未被夺回，抵抗延伸到乌鲁班巴河谷。',
        source: '《秘鲁：人与历史》第二卷', sourceUrl: 'https://fundacionbbva.pe/wp-content/uploads/2016/04/libro_000050-1.pdf#page=360',
      },
      {
        id: 'manco-ollantaytambo', year: 1537, phase: '会战', place: '奥扬泰坦博', area: 'andes', location: [-72.27, -13.26],
        title: '曼科·印卡在奥扬泰坦博守住据点',
        detail: '曼科·印卡退到乌鲁班巴河谷，在奥扬泰坦博击退追来的西班牙军及其盟友。此后，抵抗的政治中心逐渐转移到比尔卡班巴。',
        source: '芝加哥大学 · 奥扬泰坦博考古研究', sourceUrl: 'https://knowledge.uchicago.edu/records/7gps5-yp552',
      },
      {
        id: 'vilcabamba-tupac-amaru', year: 1572, phase: '结束', place: '库斯科主广场', area: 'andes', location: [-71.979, -13.516],
        title: '比尔卡班巴末代君主图帕克·阿马鲁在库斯科遇害',
        detail: '西班牙人占领比尔卡班巴后，将被俘的图帕克·阿马鲁押至库斯科处死。自曼科·印卡以来延续数十年的独立政权至此结束。',
        source: '秘鲁文化部库斯科分局 · 比尔卡班巴的抵抗', sourceUrl: 'https://www.culturacusco.gob.pe/wp-content/uploads/2017/07/DDC-Z.A.-DE-CHOQUEQUIRAO-2021.pdf#page=9',
      },
    ],
  },
  {
    id: 'hammurabi-conquests', name: '汉谟拉比扩张战争', nodes: [
      {
        id: 'hammurabi-larsa', year: -1763, phase: '兼并', place: '拉尔萨', area: 'westasia', location: [45.854, 31.286],
        title: '巴比伦兼并拉尔萨',
        detail: '汉谟拉比击败长期统治拉尔萨的里姆辛。拉尔萨旧王国的城市随之纳入巴比伦的统治。',
        dateNote: '依古巴比伦中年表折算为约公元前1763年。王年与公历的对应随采用的年表而变。',
        source: '哥伦比亚大学国际事务网络 · 两河流域的政权变迁', sourceUrl: 'https://ciaotest.cc.columbia.edu/isa/wid01/',
      },
      {
        id: 'hammurabi-mari-taken', year: -1761, phase: '易手', place: '马里', area: 'westasia', location: [40.89, 34.55],
        title: '巴比伦控制幼发拉底河畔的马里',
        detail: '马里曾与巴比伦结盟。汉谟拉比攻占马里后，末代君主齐姆里·利姆的统治结束。',
        dateNote: '依中年表用约公元前1761年标记巴比伦占领马里。',
        source: '《世界历史的重要文献》· 汉谟拉比年代', sourceUrl: 'https://dhjhkxawhe8q4.cloudfront.net/schlagergroup-wp/wp-content/uploads/2022/03/02120651/MDWH_sample-pages.pdf#page=17',
      },
      {
        id: 'mari-palace-destroyed', year: -1759, phase: '王都被毁', place: '马里王宫', area: 'westasia', location: [40.889, 34.55],
        title: '马里王宫遭毁',
        detail: '巴比伦军队毁坏了马里王宫。遗址中保存的大量行政记录和外交书信，使人们还能追溯王国末年的政治生活。',
        dateNote: '遗址研究对毁城有约前1760年和前1759年两种断代。这里采用法国考古项目政治史年表的前1759年。',
        source: '法国文化部 · 马里王国政治史', sourceUrl: 'https://archeologie.culture.gouv.fr/mari/en/political-history',
      },
    ],
  },
  {
    id: 'peloponnesian-war', name: '伯罗奔尼撒战争', nodes: [
      {
        id: 'plataea-war-begins', year: -431, phase: '爆发', place: '普拉提亚', area: 'europe', location: [23.268, 38.214],
        title: '底比斯人进攻普拉提亚',
        detail: '底比斯人试图让普拉提亚脱离与雅典的同盟，遭到当地居民抵抗。修昔底德以此事记述战争正式爆发。',
        source: '剑桥大学出版社 · 修昔底德《伯罗奔尼撒战争史》第二卷', sourceUrl: 'https://www.cambridge.org/core/books/abs/thucydides/first-year-of-the-war-43130-ii-1471/4997917E81E1DC5FE20C77AD67101BB4',
      },
      {
        id: 'athens-syracuse-defeat', year: -413, phase: '转折', place: '叙拉古一带', area: 'europe', location: [15.28, 37.04],
        title: '雅典的西西里远征失败',
        detail: '雅典围攻叙拉古的远征军溃败，大批人员被俘。雅典损失船只和人力，西西里的战事也改变了爱琴海两大同盟的实力对比。',
        locationNote: '远征军在叙拉古周边多处作战和投降，标记位于城港一带。',
        source: '利维乌斯古代史资料库 · 西西里远征', sourceUrl: 'https://www.livius.org/articles/concept/peloponnesian-war/sicilian-expedition/',
      },
      {
        id: 'athens-surrenders-sparta', year: -404, phase: '结束', place: '雅典', area: 'europe', location: [23.726, 37.974],
        title: '雅典向斯巴达投降',
        detail: '围城和粮食短缺迫使雅典接受和约。雅典交出大部分舰船，拆除长墙，在爱琴海建立的海上霸权瓦解。',
        source: '剑桥大学出版社 · 希腊古典史年代', sourceUrl: 'https://assets.cambridge.org/97811070/15371/frontmatter/9781107015371_frontmatter.pdf#page=24',
      },
    ],
  },
  {
    id: 'thirty-years-war', name: '三十年战争', nodes: [
      {
        id: 'prague-defenestration', phase: '爆发', place: '布拉格城堡',
        chronicleTitle: '布拉格掷出窗外事件引爆三十年战争',
      },
      {
        id: 'white-mountain', year: 1620, phase: '转折', place: '布拉格近郊 · 白山', area: 'europe', location: [14.32, 50.08],
        title: '波希米亚起义军在白山战败',
        detail: '皇帝及其盟军在布拉格西侧获胜。波希米亚起义政权失去首都，哈布斯堡君主随后在当地重建统治。',
        source: '德国历史博物馆 · 白山之战', sourceUrl: 'https://www.dhm.de/archiv/ausstellungen/mythen/english/freiheib.html',
      },
      {
        id: 'lutzen-king-dies', year: 1632, phase: '会战', place: '吕岑', area: 'europe', location: [12.15, 51.26],
        title: '瑞典国王古斯塔夫二世·阿道夫在吕岑阵亡',
        detail: '瑞典国王在与皇帝军队的会战中阵亡。瑞典此后由新的军政领导人继续参与战争。',
        source: '吕岑1632博物馆 · 吕岑之战', sourceUrl: 'https://museum-luetzen-1632.de/en',
      },
      {
        id: 'rocroi-french-victory', year: 1643, phase: '会战', place: '罗克鲁瓦', area: 'europe', location: [4.52, 49.93],
        title: '法军在罗克鲁瓦取胜',
        detail: '昂吉安公爵率法军击败西班牙军队。这场胜利使这位后来称为大孔代的统帅崭露头角，法国与西班牙之间的战争仍在继续。',
        source: '法国陆军博物馆 · 大孔代', sourceUrl: 'https://www.musee-armee.fr/fileadmin/user_upload/Documents/Support-Visite-Fiches-Objets/Fiches-periode-louis-XIV/MA_fiche-conde.pdf#page=1',
      },
      {
        id: 'munster-french-envoys', year: 1644, phase: '和谈', place: '明斯特', area: 'europe', location: [7.628, 51.96],
        title: '法国使节抵达明斯特参加和谈',
        detail: '法国代表抵达明斯特，与皇帝一方展开交涉。和谈分在明斯特和奥斯纳布吕克两城举行，到本图最后一年，谈判与战事仍在同时进行。',
        source: '《剑桥近代史》· 威斯特伐利亚和议', sourceUrl: 'https://www.cristoraul.org/ENGLISH/READINGHALL/THIRDMILLENNIUMLIBRARY/THE-THIRTY-YEARS-WAR/14-THE-PEACE-OF-WESTPHALIA.html',
      },
    ],
  },
];
