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
];
