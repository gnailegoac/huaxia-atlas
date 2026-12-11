// Historical city names and archaeological localities are distinct record types.
// Intervals use historical numbering (1 BCE, then 1 CE) and year-end snapshots.
(() => {
  'use strict';
  const sources = {
    olduvai:['Olduvai Geochronology and Archaeology Project · 第二地层','https://hdl.handle.net/10138/303935'],
    rome:['大都会艺术博物馆 · 罗马与拜占庭','https://www.metmuseum.org/-/media/files/learn/for-educators/publications-for-educators/byzantine.pdf'],
    constantine:['乌得勒支大学 · Constantinople through the Ages','https://research-portal.uu.nl/ws/files/248133413/9789004710986-BP000009.pdf'],
    ottoman:['《奥斯曼帝国百科全书》· Istanbul','https://psi424.cankaya.edu.tr/uploads/files/Agoston%20and%20Masters%2C%20Enc%20of%20Ott%20Empire.PDF#page=325'],
    lutetia:['法国文化部 · 罗马时代的卢泰西亚','https://archeologie.culture.gouv.fr/paris/en/early-roman-city'],
    medievalParis:['《法国史辞典》· 中世纪巴黎','https://www.larousse.fr/archives/histoire_de_france/page/917'],
    mettis:['梅斯市文保报告 · 墨洛温与加洛林时期的梅蒂斯','https://metz.fr/pages/conseil_municipal/seances/cm161124/doc/30_d1479823326140.pdf#page=93'],
    london:['伦敦博物馆 · 伦迪尼乌姆年表','https://www.londonmuseum.org.uk/collections/london-stories/timeline-roman-london-londinium/'],
    baghdad:['《伊朗百科全书》· 巴格达与阿拔斯王朝','https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/'],
    seoul:['首尔市政府 · 城市沿革','https://english.seoul.go.kr/seoul-views/meaning-of-seoul/1-history/'],
    edo:['东京观光财团 · 江户的历史','https://www.gotokyo.org/en/see-and-do/history/index.html'],
    mexica:['墨西哥国家人类学与历史研究所 · 墨西加人的都城','https://lugares.inah.gob.mx/es/pagina-de-elemento/1997'],
    mexico1521:['墨西哥国家统计与地理研究所 · 墨西哥城沿革','https://www.inegi.org.mx/contenidos/productos/prod_serv/contenidos/espanol/bvinegi/productos/integracion/estd_perspect/sep_20145/df/702825067656.pdf#page=81'],
    cuzco1533:['美国国会图书馆藏 · 1533年库斯科','https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/75/83/80/2021758380/2021758380.pdf#page=30'],
    mesopotamia:['伊拉克世界遗产申报档案 · 乌鲁克、乌尔、埃里都的占用分期','https://whc.unesco.org/document/169033#page=83'],
    memphis:['埃及旅游和文物部 · 孟菲斯城址','https://egymonuments.gov.eg/en/world-heritage/memphis-and-its-necropolis/'],
    whitewall:['伦敦大学学院 · 孟菲斯的埃及名称与行政地位','https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html'],
    piramesse:['大都会艺术博物馆 · 拉美西斯时代的行政中心','https://resources.metmuseum.org/resources/metpublications/pdf/Treasures_from_Tell_Basta_The_Metropolitan_Museum_Journal_v_47_2012.pdf#page=26'],
    abydos:['埃及旅游和文物部 · 早王朝的阿拜多斯陵墓','https://egymonuments.gov.eg/en/historical-periods/early-dynastic-period'],
    harappa:['哈拉帕考古研究项目 · 拉维、科特迪吉和成熟哈拉帕分期','https://www.harappa.com/sites/default/files/pdf/Kenoyer2005_Excavations%20at%20Harappa%202000-2001%20New%20insights%20on.pdf'],
    watson:['南密西西比大学 · 沃森布雷克土丘群测年','https://aquila.usm.edu/fac_pubs/8240/'],
    caral:['秘鲁卡拉尔考古区 · 城址占用分期','https://www.zonacaral.gob.pe/downloads/publicaciones/libro-caral-supe-la-civilizacion-2008.pdf#page=14'],
    kuk:['《科学》· 库克沼泽三期农业遗存测年','https://pubmed.ncbi.nlm.nih.gov/12817084/'],
    wairau:['新西兰百科全书 Te Ara · 怀劳河口遗址','https://teara.govt.nz/en/interactive/31749/wairau-bar-archaeological-site'],
    samoa:['萨摩亚国家大学 · 普莱梅莱石台考古','https://www.sadil.ws/bitstream/handle/123456789/4598/Archaeology_in_Samoa_The_Pulemelei_Inves.pdf?sequence=1#page=59'],
    teouma:['怀卡托大学 · 特乌马拉皮塔墓地测年','https://researchcommons.waikato.ac.nz/entities/publication/db442635-1582-489f-ac50-b0ea95992731'],
    jamestown:['美国国家公园管理局 · 詹姆斯敦沿革','https://www.nps.gov/jame/learn/historyculture/chronology-of-jamestown-events.htm'],
    ptolemy:['牛津古典学研究百科 · 托勒密埃及','https://academic.oup.com/edited-volume/61673/chapter-abstract/548206937'],
    delhi:['印度国家古迹管理局 · 德里诸城','https://nma.gov.in/showfile.php?lang=2&level=0&lid=16&ls_id=892&nma_type=0#page=14'],
    siri:['德里旅游局 · 西里城','https://www.delhitourism.gov.in/aboutus/siri.html'],
    lodi:['印度人口普查局 · 德里地区历史沿革','https://censusindia.gov.in/nada/index.php/catalog/913/download/36520/DH_2011_0700_PART_B_DCHB_NCT_OF_DELHI.pdf#page=31'],
    tughlaq:['德里旅游局 · 图格鲁克诸城与还都','https://delhitourism.gov.in/aboutus/tughlakabad.html'],
    firozabad:['印度人口普查局 · 菲鲁扎巴德宫城','https://censusindia.gov.in/nada/index.php/catalog/28577/download/31759/48858_1951_DEL.pdf#page=16'],
    kyiv:['《乌克兰百科全书》· 基辅公国','https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CK%5CY%5CKyivprincipality.htm'],
    novgorod:['世界遗产档案 · 诺夫哥罗德城史','https://whc.unesco.org/document/194955#page=20'],
    ghazni:['《伊朗百科全书》· 加兹尼历史地理','https://www.iranicaonline.org/articles/%E1%B8%A1azni-i-historical-geography/'],
    silla:['韩国国史编纂委员会 · 三国都城与王宫','https://contents.history.go.kr/front/tz/view.do?levelId=tz_b10'],
    seorabeol:['庆州市 · 新罗都城徐罗伐','https://gyeongju.go.kr/open_content/eng/page.do?mnu_uid=1360'],
    uyghur:['德国考古研究院 · 斡耳朵八里城址','https://publications.dainst.org/journals/joga/article/download/4166/7914#page=3'],
    timna:['也门世界遗产预备名单 · 盖特班诸都城','https://whc.unesco.org/en/tentativelists/6856/'],
    quebec:['加拿大公园管理局 · 魁北克总督驻地沿革','https://parks.canada.ca/lhn-nhs/qc/saintlouisforts/culture/histoire-history/natcul1'],
    manhattan:['纽约市地标保护委员会 · 曼哈顿考古报告','https://s-media.nyc.gov/agencies/lpc/arch_reports/2062.pdf#page=23'],
    delaware:['特拉华州档案馆 · 新瑞典总督驻地','https://archivesfiles.delaware.gov/markers/pdfs/NC_197_B_Collected_Research_Materials.pdf#page=212'],
    kongo:['安哥拉世界遗产申报档案 · 王都改称圣萨尔瓦多','https://whc.unesco.org/document/159689#page=115'],
    batavia:['印度尼西亚世界遗产预备名单申报档案 · 巴达维亚老城','https://whc.unesco.org/en/tentativelists/6010/'],
    kumbi:['毛里塔尼亚世界遗产预备名单申报档案 · 昆比萨莱城址','https://whc.unesco.org/en/tentativelists/1546/'],
    sumatra:['东南亚研究所 · 巨港考古与室利佛逝铭文','https://www.iseas.edu.sg/wp-content/uploads/2015/07/miksic_1979.pdf#page=108'],
    teyun:['哥伦比亚国家人类学与历史研究所 · 泰尤纳考古公园','https://www.icanh.gov.co/parques-icanh/parque-arqueologico-teyuna'],
    kuelap:['秘鲁文化部 · 奎拉普城址','https://www.gob.pe/institucion/cultura/noticias/313495-la-zona-arqueologica-monumental-de-kuelap-reabre-sus-puertas-con-todas-las-medidas-de-bioseguridad/'],
    moche:['大都会艺术博物馆 · 公元一至五世纪安第斯地区年表','https://artistproject.metmuseum.org/toah/ht/05/sac.html'],
    norse:['《自然》· 公元1021年纽芬兰木材测年','https://doi.org/10.1038/s41586-021-03972-8'],
    lapaha:['詹姆斯库克大学 · 拉帕哈王廷遗址考古','https://researchonline.jcu.edu.au/49510/'],
    munga:['澳大利亚国家博物馆 · 芒戈湖遗址','https://www.nma.gov.au/defining-moments/resources/mungo-lady'],
  };

  // The site number links to the World Heritage Centre's individual record.
  // Coordinates refer to the historic city or excavation itself, including for
  // serial World Heritage properties whose administrative centre is elsewhere.
  const records=[];
  function region(zone, rows) {
    for (const [from,to,lon,lat,name,aliases,modern,reference,kind='城邑',capital] of rows) {
      const [source,sourceUrl]=typeof reference==='number'
        ? ['联合国教科文组织世界遗产中心 · 遗产档案 '+reference,'https://whc.unesco.org/en/list/'+reference+'/']
        : sources[reference];
      const point={from,to,lon,lat,name,aliases:aliases.split('|'),modern,source,sourceUrl,kind,zone,world:true,
        rank:capital?1:2,major:true,nameBasis:kind.includes('遗址')?'现代考古名称':'历史地名'};
      if (capital) [point.capitalOf,...point.capitalPolities]=capital;
      records.push(point);
    }
  }

  region('africa',[
    [-1700000,-1500000,35.35,-2.99,'奥杜威峡谷遗址','Olduvai|Oldupai','坦桑尼亚恩戈罗恩戈罗','olduvai','遗址'],
    [-3100,-2501,31.25,29.85,'孟菲斯城址','Memphis|Mit Rahina|孟斐斯','埃及米特拉希纳','memphis','遗址'],
    [-2500,-2201,31.25,29.85,'白墙','Ineb-hedj|inb-HD|Memphis|孟菲斯|孟斐斯','埃及米特拉希纳','whitewall','行政中心',['埃及古王国','Old Kingdom of Egypt']],
    [-2200,-2200,31.25,29.85,'孟菲斯城址','Memphis|Mit Rahina|孟斐斯','埃及米特拉希纳','memphis','遗址'],
    [-1250,-1150,31.82,30.80,'培尔拉美西斯','Pi-Ramesses|Pi-Ramesse|Per-Ramesses','埃及坎提尔','piramesse','王都',['埃及新王国','New Kingdom of Egypt']],
    [-3050,-2900,31.91,26.18,'阿拜多斯王陵遗址','Abydos|Umm el-Qaab','埃及乌姆卡阿布','abydos','遗址'],
    [-2600,-2200,31.13,29.98,'吉萨墓地遗址','Giza|Gizeh','埃及吉萨',86,'遗址'],
    [-1500,-1100,32.65,25.72,'底比斯','Thebes|Waset','埃及卢克索',87],
    [-600,-147,10.32,36.85,'迦太基','Qart-Ḥadašt|Carthage|Carthago','突尼斯迦太基',37,'都城',['迦太基','Carthage']],
    [1,400,10.32,36.85,'卡尔塔戈','Carthago|迦太基','突尼斯迦太基',37],
    [100,350,14.29,32.64,'莱普提斯马格纳','Lepcis Magna|Leptis Magna','利比亚胡姆斯',183],
    [-270,300,33.72,16.94,'麦罗埃','Meroë|Meroe','苏丹巴杰拉维耶附近',1336,'都城',['库施','Kingdom of Kush']],
    [-304,-31,29.91,31.20,'亚历山大里亚','Alexandria|Ἀλεξάνδρεια|亚历山大港','埃及亚历山大港','ptolemy','都城',['托勒密王国','Ptolemaic Kingdom']],
    [100,650,38.72,14.13,'阿克苏姆','Aksum|Axum|阿克森','埃塞俄比亚阿克苏姆',15,'都城',['阿克苏姆王国','Kingdom of Axum']],
    [1201,1300,39.04,12.03,'拉利贝拉岩窟教堂遗址','Lalibela|Roha','埃塞俄比亚拉利贝拉',18,'遗址'],
    [1636,1644,37.47,12.61,'贡德尔','Gondar|Gonder','埃塞俄比亚贡德尔',19,'王廷',['埃塞俄比亚帝国','Ethiopian Empire']],
    [1201,1500,39.52,-8.96,'基尔瓦基西瓦尼','Kilwa Kisiwani|Quiloa','坦桑尼亚基尔瓦基西瓦尼岛',144],
    [1501,1644,40.90,-2.27,'拉穆','Lamu|Amu','肯尼亚拉穆岛',1055],
    [1100,1450,30.93,-20.27,'大津巴布韦遗址','Great Zimbabwe','津巴布韦马斯温戈附近',364,'遗址'],
    [1220,1290,29.24,-22.21,'马蓬古布韦遗址','Mapungubwe','南非林波波河谷',1099,'遗址'],
    [1400,1490,14.25,-6.27,'姆班扎刚果','Mbanza Kongo|São Salvador','安哥拉姆班扎刚果',1511,'都城',['刚果王国','Kingdom of Kongo']],
    [1600,1644,14.25,-6.27,'圣萨尔瓦多','São Salvador|Mbanza Kongo|姆班扎刚果','安哥拉姆班扎刚果','kongo','都城',['刚果王国','Kingdom of Kongo']],
    [1401,1600,-3.00,16.77,'廷巴克图','Timbuktu|Tombouctou','马里廷巴克图',119],
    [1401,1600,-4.56,13.91,'杰内','Djenné|Jenne','马里杰内',116],
    [900,1200,-7.97,15.76,'昆比萨莱城址','Koumbi Saleh|Kumbi Saleh','毛里塔尼亚东胡德省','kumbi','遗址'],
    [1495,1590,-0.04,16.29,'加奥','Gao|Gawgaw','马里加奥',1139,'都城',['桑海帝国','Songhai Empire']],
    [800,1644,10.10,35.68,'凯鲁万','Kairouan|al-Qayrawān','突尼斯凯鲁万',499],
    [1000,1644,-4.98,34.06,'非斯','Fās|Fez|Fes','摩洛哥非斯',170],
    [1072,1644,-8.00,31.63,'马拉喀什','Marrakesh|Marrakech','摩洛哥马拉喀什',331],
    [969,972,31.26,30.05,'开罗','al-Qāhira|Cairo','埃及开罗',89,'新筑宫城'],
    [973,1170,31.26,30.05,'开罗','al-Qāhira|Cairo','埃及开罗',89,'都城',['法蒂玛王朝','Fatimid Caliphate']],
    [1171,1259,31.26,30.05,'开罗','al-Qāhira|Cairo','埃及开罗',89],
    [1260,1516,31.26,30.05,'开罗','al-Qāhira|Cairo','埃及开罗',89,'都城',['马穆鲁克苏丹国','Mamluk Sultanate']],
    [1517,1644,31.26,30.05,'开罗','al-Qāhira|Cairo','埃及开罗',89],
  ]);
  region('europe',[
    [950,1131,30.52,50.45,'基辅','Kyiv|Kiev|Kyïv','乌克兰基辅','kyiv','大公驻地',['基辅罗斯',"Kievan Rus'"]],
    [1136,1477,31.28,58.52,'诺夫哥罗德','Novgorod|Новгород','俄罗斯大诺夫哥罗德','novgorod','都城',['诺夫哥罗德共和国','Novgorod Republic']],
    [-900000,-780000,-3.52,42.35,'阿塔普埃尔卡遗址','Atapuerca|Gran Dolina','西班牙布尔戈斯附近',989,'遗址'],
    [-3100,-2500,-3.34,59.05,'斯卡拉布雷遗址','Skara Brae','英国奥克尼群岛',514,'遗址'],
    [-2500,-2000,-1.83,51.18,'巨石阵遗址','Stonehenge','英国威尔特郡埃姆斯伯里',373,'遗址'],
    [-450,-28,12.49,41.89,'罗马','Roma|Rome','意大利罗马','rome','都城',['罗马共和国','Roman Republic']],
    [-27,283,12.49,41.89,'罗马','Roma|Rome','意大利罗马','rome','都城',['罗马帝国','Roman Empire']],
    [284,1644,12.49,41.89,'罗马','Roma|Rome','意大利罗马',91],
    [1,78,14.49,40.75,'庞贝','Pompeii','意大利坎帕尼亚庞贝',829],
    [-400,200,23.72,37.98,'雅典','Athênai|Athens|Ἀθῆναι','希腊雅典',404],
    [-500,329,28.98,41.01,'拜占庭','Byzantion|Byzantium|Βυζάντιον','土耳其伊斯坦布尔历史半岛','constantine'],
    [330,1203,28.98,41.01,'君士坦丁堡','Constantinople|Konstantinoupolis|Κωνσταντινούπολις','土耳其伊斯坦布尔历史半岛','constantine','都城',['东罗马帝国','Eastern Roman Empire','Byzantine Empire']],
    [1204,1260,28.98,41.01,'君士坦丁堡','Constantinople|Constantinopolis','土耳其伊斯坦布尔历史半岛','constantine','都城',['拉丁帝国','Latin Empire']],
    [1261,1452,28.98,41.01,'君士坦丁堡','Constantinople|Konstantinoupolis','土耳其伊斯坦布尔历史半岛','constantine','都城',['东罗马帝国','Eastern Roman Empire','Byzantine Empire']],
    [1453,1644,28.98,41.01,'君士坦丁尼耶','Kostantiniyye|Constantinople|君士坦丁堡|İstanbul','土耳其伊斯坦布尔历史半岛','ottoman','都城',['奥斯曼帝国','Ottoman Empire']],
    [50,300,-0.09,51.51,'伦迪尼乌姆','Londinium|Roman London','英国伦敦城','london'],
    [1100,1644,-0.09,51.51,'伦敦','London|Londres','英国伦敦',426],
    [1,300,2.34,48.85,'卢泰西亚','Lutetia|Lutèce|吕泰西亚','法国巴黎', 'lutetia'],
    [508,1099,2.35,48.85,'巴黎','Paris|Parisius','法国巴黎','medievalParis'],
    [1100,1644,2.35,48.85,'巴黎','Paris','法国巴黎',600],
    [1000,1644,12.34,45.43,'威尼斯','Venezia|Venetia|Venice','意大利威尼斯',394,'都城',['威尼斯共和国','Republic of Venice']],
    [1250,1491,-3.60,37.18,'格拉纳达','Gharnāṭa|Granada','西班牙格拉纳达',314,'都城',['格拉纳达酋长国','Emirate of Granada']],
    [1492,1644,-3.60,37.18,'格拉纳达','Granada','西班牙格拉纳达',314],
    [1300,1644,-9.13,38.71,'里斯本','Lisboa|Lisbon','葡萄牙里斯本',263],
    [1300,1644,19.94,50.06,'克拉科夫','Kraków|Cracovia|Krakow','波兰克拉科夫',29],
    [1500,1644,37.62,55.75,'莫斯科','Москва|Moskva|Moscow','俄罗斯莫斯科',545],
  ]);
  region('asia',[
    [-500,250,45.34,15.43,'马里卜','Marib|Mārib|Ma’rib','也门马里卜古城',1700,'都城',['示巴王国','Sabaeans']],
    [-400,-50,45.73,14.87,'提姆纳','Timna|Timnaʿ','也门拜汉河谷','timna','都城',['盖特班王国','Qataban']],
    [977,1149,68.42,33.56,'加兹尼','Ḡaznī|Ghazni|Ghazna','阿富汗加兹尼','ghazni','都城',['加兹尼帝国','Ghaznavid Empire']],
    [250,481,129.22,35.84,'金城','Geumseong|Kŭmsŏng|Gyeongju','韩国庆州','silla','王都',['新罗','Silla']],
    [668,934,129.22,35.84,'徐罗伐','Seorabeol|Sŏrabŏl|Gyeongju','韩国庆州','seorabeol','王都',['统一新罗','Unified Silla']],
    [745,839,102.66,47.43,'斡耳朵八里','Ordu-Baliq|Ordu Baliq|Karabalgasun','蒙古国鄂尔浑河谷','uyghur','汗廷',['回鹘','Uyghur Khaganate']],
    [-263,-241,27.18,39.13,'帕加马','Pergamon|Pergamum|帕加蒙','土耳其贝尔加马',1457,'政务中心',['帕加马王国','Kingdom of Pergamon']],
    [-240,-134,27.18,39.13,'帕加马','Pergamon|Pergamum|帕加蒙','土耳其贝尔加马',1457,'王都',['帕加马王国','Kingdom of Pergamon']],
    [-750000,-200000,110.82,-7.40,'桑义兰遗址','Sangiran','印度尼西亚爪哇岛桑义兰',593,'遗址'],
    [-9600,-8200,38.92,37.22,'哥贝克力石阵遗址','Göbekli Tepe|Gobekli','土耳其尚勒乌尔法附近',1572,'遗址'],
    [-7400,-6200,32.83,37.67,'恰塔霍裕克东丘遗址','Çatalhöyük|Catalhoyuk','土耳其科尼亚附近',1405,'遗址'],
    [-8300,-7300,35.44,31.87,'苏丹丘遗址','Tell es-Sultan|Jericho|耶利哥','巴勒斯坦杰里科',1687,'遗址'],
    [-4000,-2000,45.64,31.32,'乌鲁克遗址','Uruk|Warka|Unug|乌尔克','伊拉克沃尔卡','mesopotamia','遗址'],
    [-3500,-2000,46.10,30.96,'乌尔遗址','Ur|Tell el-Muqayyar|乌尔','伊拉克穆盖亚尔丘','mesopotamia','遗址'],
    [-5000,-3000,46.00,30.81,'埃里都遗址','Eridu|Tell Abu Shahrain','伊拉克阿布沙赫赖因丘','mesopotamia','遗址'],
    [-4000,-2000,48.25,32.19,'苏萨城址','Susa|Shush|苏萨','伊朗舒什',1455,'遗址'],
    [-3300,-1900,72.86,30.63,'哈拉帕遗址','Harappa|Harappā','巴基斯坦旁遮普省哈拉帕','harappa','遗址'],
    [-2500,-1900,68.14,27.33,'摩亨佐达罗遗址','Mohenjo-daro|Moenjodaro','巴基斯坦信德省',138,'遗址'],
    [-2600,-1900,70.21,23.89,'多拉维拉遗址','Dholavira','印度古吉拉特邦卡迪尔岛',1645,'遗址'],
    [-1500,-1200,34.63,40.02,'哈图沙','Ḫattuša|Hattusha|Hattusa','土耳其博阿兹卡莱',377,'都城',['赫梯王国','Hittites']],
    [-625,-540,44.42,32.54,'巴比伦','Bābili|Babylon','伊拉克希拉附近',278,'都城',['新巴比伦王国','Neo-Babylonian Empire']],
    [-539,-300,44.42,32.54,'巴比伦','Bābili|Babylon','伊拉克希拉附近',278],
    [-518,-331,52.89,29.93,'波斯波利斯','Pārsa|Persepolis|帕尔萨','伊朗马尔夫达什特附近',114,'王都',['阿契美尼德王朝','Achaemenid Empire']],
    [-100,100,72.83,33.76,'锡尔卡普遗址','Sirkap|Taxila|塔克西拉','巴基斯坦塔克西拉',139,'遗址'],
    [450,1190,85.44,25.14,'那烂陀寺','Nālandā|Nalanda','印度比哈尔邦那烂陀',1502,'寺院'],
    [1,270,38.27,34.55,'帕尔米拉','Tadmor|Palmyra|泰德穆尔','叙利亚泰德穆尔',23],
    [661,743,36.31,33.51,'大马士革','Dimashq|Damascus','叙利亚大马士革',20,'都城',['倭马亚王朝','Umayyad Caliphate']],
    [744,1644,36.31,33.51,'大马士革','Dimashq|Damascus','叙利亚大马士革',20],
    [762,835,44.36,33.34,'和平城','Madīnat al-Salām|Baghdad|巴格达','伊拉克巴格达','baghdad','都城',['阿拔斯王朝','Abbasid Caliphate']],
    [836,891,43.84,34.20,'萨迈拉','Sāmarrāʾ|Samarra','伊拉克萨迈拉',276,'都城',['阿拔斯王朝','Abbasid Caliphate']],
    [892,1257,44.38,33.34,'巴格达','Baghdād|Baghdad|和平城','伊拉克巴格达','baghdad','都城',['阿拔斯王朝','Abbasid Caliphate','Abbasid Caliphate/Buyid Dynasty']],
    [1258,1644,44.38,33.34,'巴格达','Baghdād|Baghdad','伊拉克巴格达','baghdad'],
    [1001,1644,64.42,39.77,'布哈拉','Bukhārā|Bukhara','乌兹别克斯坦布哈拉',602],
    [1380,1644,66.98,39.65,'撒马尔罕','Samarqand|Samarkand','乌兹别克斯坦撒马尔罕',603],
    [1598,1644,51.68,32.66,'伊斯法罕','Eṣfahān|Isfahan','伊朗伊斯法罕',115,'都城',['萨法维王朝','Safavid Dynasty']],
    [1206,1210,77.19,28.52,'德里','Dihlī|Delhi','印度德里梅赫劳利',233],
    [1211,1289,77.19,28.52,'德里','Dihlī|Delhi','印度德里梅赫劳利','delhi','都城',['德里苏丹国（奴隶王朝）','Mamluk Dynasty']],
    [1290,1302,77.19,28.52,'德里','Dihlī|Delhi','印度德里梅赫劳利','delhi','都城',['卡尔吉王朝','Khalji Dynasty']],
    [1303,1319,77.22,28.55,'西里','Siri|Delhi|德里','印度德里西里堡一带','siri','都城',['卡尔吉王朝','Khalji Dynasty']],
    [1320,1320,77.19,28.52,'德里','Dihlī|Delhi','印度德里梅赫劳利',233],
    [1324,1324,77.26,28.51,'图格鲁克堡','Tughlaqabad|Tughlakabad|Delhi','印度德里图格鲁克堡','tughlaq','都城',['图格鲁克王朝','Tughlaq Dynasty']],
    [1332,1333,75.21,19.94,'道拉塔巴德','Daulatabad|Deogiri|Devagiri','印度马哈拉施特拉邦道拉塔巴德','tughlaq','都城',['图格鲁克王朝','Tughlaq Dynasty']],
    [1335,1350,77.21,28.54,'贾汉帕纳','Jahanpanah|Delhi','印度德里贝甘普尔一带','tughlaq','都城',['图格鲁克王朝','Tughlaq Dynasty']],
    [1354,1387,77.25,28.64,'菲鲁扎巴德','Firozabad|Firuzabad|Delhi','印度德里菲鲁兹沙堡','firozabad','都城',['图格鲁克王朝','Tughlaq Dynasty']],
    [1414,1450,77.23,28.63,'德里','Dihlī|Delhi','印度德里','lodi','都城',['赛义德王朝','Sayyid Dynasty']],
    [1451,1503,77.23,28.63,'德里','Dihlī|Delhi','印度德里','lodi','都城',['洛迪王朝','Lodi Dynasty']],
    [1504,1525,78.02,27.18,'阿格拉','Agra|Āgra','印度北方邦阿格拉','lodi','都城',['洛迪王朝','Lodi Dynasty']],
    [-290,-201,80.40,8.35,'阿努拉德普勒','Anurādhapura|Anuradhapura','斯里兰卡阿努拉德普勒',200,'都城',['阿努拉德普勒','Anurādhapura']],
    [1,425,80.40,8.35,'阿努拉德普勒','Anurādhapura|Anuradhapura','斯里兰卡阿努拉德普勒',200,'都城',['阿努拉德普勒','Anurādhapura']],
    [485,494,80.76,7.96,'锡吉里耶','Sigiriya|Sinhagiri','斯里兰卡锡吉里耶',202,'王都',['阿努拉德普勒','Anurādhapura']],
    [500,800,80.40,8.35,'阿努拉德普勒','Anurādhapura|Anuradhapura','斯里兰卡阿努拉德普勒',200,'都城',['阿努拉德普勒','Anurādhapura']],
    [1400,1564,76.47,15.31,'毗奢耶那伽罗','Vijayanagara|Hampi|胜利城','印度卡纳塔克邦亨比',241,'都城',['毗奢耶那伽罗帝国','Vijayanagara Empire']],
    [1572,1584,77.67,27.10,'法泰赫普尔西克里','Fatehpur Sikri|胜利城','印度北方邦法泰赫普尔西克里',255,'都城',['莫卧儿帝国','Mughal Empire']],
    [1600,1644,78.02,27.18,'阿格拉','Agra|Āgra','印度北方邦阿格拉',251],
    [1590,1644,74.31,31.59,'拉合尔','Lahore|Lāhaur','巴基斯坦拉合尔',171],
    [1100,1286,94.86,21.17,'蒲甘','Bagan|Pagan','缅甸蒲甘',1588,'都城',['蒲甘王国','Pagan Kingdom']],
    [683,1000,104.75,-3.00,'室利佛逝巨港遗址','Śrīvijaya|Srivijaya|Palembang','印度尼西亚苏门答腊岛巨港','sumatra','遗址'],
    [1200,1350,103.86,13.44,'吴哥城','Angkor Thom|大城','柬埔寨暹粒吴哥城',668,'都城',['高棉帝国','Khmer Empire']],
    [1250,1400,99.82,17.02,'素可泰','Sukhothai|Sukhodaya','泰国素可泰古城',574],
    [1351,1644,100.56,14.35,'阿瑜陀耶','Ayutthaya|大城','泰国大城府',576,'都城',['阿瑜陀耶王国','Ayutthaya Kingdom']],
    [1420,1510,102.25,2.20,'满剌加','Melaka|Malacca|马六甲','马来西亚马六甲',1223,'都城',['满剌加苏丹国','Sultanate of Malacca']],
    [1511,1644,102.25,2.20,'马六甲','Malaca|Melaka|Malacca','马来西亚马六甲',1223],
    [1619,1644,106.81,-6.14,'巴达维亚','Batavia|Jakarta|雅加达','印度尼西亚雅加达老城','batavia'],
    [1010,1396,105.84,21.04,'昇龙','Thăng Long|升龙|Hanoi','越南河内',1328],
    [1235,1259,102.84,47.20,'和林','Qaraqorum|Karakorum|哈剌和林','蒙古国哈尔和林附近',1081,'都城',['大蒙古国','Mongol Empire']],
    [710,739,135.79,34.69,'平城京','Heijō-kyō|Heijo-kyo|Nara','日本奈良',870,'都城',['奈良时代','Nara Japan']],
    [745,783,135.79,34.69,'平城京','Heijō-kyō|Heijo-kyo|Nara','日本奈良',870,'都城',['奈良时代','Nara Japan']],
    [794,1184,135.75,35.02,'平安京','Heian-kyō|Heian-kyo|Kyoto','日本京都',688,'都城',['平安时代','Heian Japan']],
    [1185,1644,135.76,35.02,'京都','Kyōto|Kyoto|平安京','日本京都',688,'皇居'],
    [1603,1644,139.75,35.69,'江户','Edo|Tokyo|江戶','日本东京','edo','幕府驻地',['德川幕府','Tokugawa Shogunate']],
    [1000,1231,126.54,37.98,'开京','Gaegyeong|Kaegyŏng|开城','朝鲜开城',1278,'都城',['高丽','Goryeo']],
    [1270,1391,126.54,37.98,'开京','Gaegyeong|Kaegyŏng|开城','朝鲜开城',1278,'都城',['高丽','Goryeo']],
    [1405,1644,126.98,37.58,'汉城','Hanseong|Hanyang|汉阳|Seoul','韩国首尔','seoul','都城',['朝鲜王朝','Joseon']],
  ]);
  region('north-america',[
    [-3350,-3000,-92.13,32.31,'沃森布雷克土丘遗址','Watson Brake','美国路易斯安那州沃希托河谷','watson','遗址'],
    [-1650,-1100,-91.41,32.64,'波弗蒂波因特土丘遗址','Poverty Point','美国路易斯安那州东北部',1435,'遗址'],
    [850,1150,-107.96,36.06,'查科峡谷遗址','Chaco Canyon|Pueblo Bonito','美国新墨西哥州',353,'遗址'],
    [1050,1350,-90.06,38.65,'卡霍基亚土丘遗址','Cahokia Mounds|Monks Mound','美国伊利诺伊州科林斯维尔附近',198,'遗址'],
    [1200,1270,-108.47,37.17,'梅萨维德崖居遗址','Mesa Verde|Cliff Palace','美国科罗拉多州西南部',27,'遗址'],
    [1021,1021,-55.53,51.60,'兰塞奥兹牧草地遗址','L’Anse aux Meadows|L Anse aux Meadows','加拿大纽芬兰岛北端','norse','遗址'],
    [1608,1628,-71.21,46.81,'魁北克','Québec|Quebec','加拿大魁北克城','quebec','总督驻地',['新法兰西','New France']],
    [1629,1631,-71.21,46.81,'魁北克','Québec|Quebec','加拿大魁北克城','quebec'],
    [1632,1644,-71.21,46.81,'魁北克','Québec|Quebec','加拿大魁北克城','quebec','总督驻地',['新法兰西','New France']],
    [1607,1644,-76.78,37.21,'詹姆斯敦','Jamestown|James Fort','美国弗吉尼亚州詹姆斯河畔','jamestown'],
    [1626,1644,-74.01,40.70,'新阿姆斯特丹','Nieuw Amsterdam|New Amsterdam','美国纽约曼哈顿南端','manhattan','治所',['新尼德兰','New Netherland']],
    [1638,1642,-75.54,39.74,'克里斯蒂娜堡','Fort Christina|Fort Kristina','美国特拉华州威尔明顿','delaware','总督驻地',['新瑞典','New Sweden']],
    [1643,1644,-75.31,39.86,'新哥德堡','Nya Göteborg|New Gothenburg|Tinicum','美国宾夕法尼亚州蒂尼克姆岛','delaware','总督驻地',['新瑞典','New Sweden']],
    [100,600,-98.84,19.69,'特奥蒂瓦坎遗址','Teotihuacán|Teotihuacan','墨西哥墨西哥州',414,'遗址'],
    [-300,750,-96.77,17.04,'蒙特阿尔班遗址','Monte Albán|Monte Alban','墨西哥瓦哈卡附近',415,'遗址'],
    [-500,900,-89.62,17.22,'蒂卡尔遗址','Tikal|Mutul','危地马拉佩滕省',64,'遗址'],
    [500,700,-92.05,17.48,'帕伦克遗址','Palenque|Lakamha','墨西哥恰帕斯州',411,'遗址'],
    [450,800,-89.14,14.84,'科潘遗址','Copán|Copan','洪都拉斯科潘',129,'遗址'],
    [800,1150,-88.57,20.68,'奇琴伊察遗址','Chichén Itzá|Chichen Itza','墨西哥尤卡坦州',483,'遗址'],
    [1325,1427,-99.13,19.44,'特诺奇蒂特兰','Mēxihco Tenōchtitlan|México-Tenochtitlan|Tenochtitlan','墨西哥墨西哥城','mexica','都城',['特诺奇蒂特兰','Tenochtitlan']],
    [1428,1520,-99.13,19.44,'特诺奇蒂特兰','Mēxihco Tenōchtitlan|México-Tenochtitlan|Tenochtitlan','墨西哥墨西哥城','mexica','都城',['阿兹特克三城同盟','Aztec Triple Alliance','Tenochtitlan']],
    [1521,1523,-99.13,19.44,'特诺奇蒂特兰','México-Tenochtitlan|Tenochtitlan','墨西哥墨西哥城','mexico1521','陷落后的旧都'],
    [1524,1644,-99.13,19.43,'墨西哥城','Ciudad de México|Mexico City','墨西哥墨西哥城',412],
    [1503,1644,-69.88,18.47,'圣多明各','Santo Domingo','多米尼加共和国圣多明各',526],
    [1520,1644,-82.35,23.14,'哈瓦那','La Habana|Havana|San Cristóbal de la Habana','古巴哈瓦那',204],
  ]);
  region('south-america',[
    [-3000,-1800,-77.52,-10.89,'卡拉尔遗址','Caral|Caral-Supe','秘鲁苏佩河谷','caral','遗址'],
    [1,800,-76.25,1.89,'圣奥古斯丁遗址','San Agustín|San Agustin','哥伦比亚上马格达莱纳河谷',744,'遗址'],
    [500,900,-68.67,-16.55,'蒂瓦纳库遗址','Tiwanaku|Tiahuanaco','玻利维亚的的喀喀湖南',567,'遗址'],
    [100,450,-78.99,-8.14,'莫切日月神庙遗址','Huaca del Sol|Huaca de la Luna|Moche','秘鲁特鲁希略附近','moche','遗址'],
    [900,1450,-77.92,-6.42,'奎拉普遗址','Kuélap|Kuelap','秘鲁亚马孙地区','kuelap','遗址'],
    [1000,1500,-73.93,11.04,'泰尤纳遗址','Teyuna|Ciudad Perdida','哥伦比亚圣玛尔塔内华达山脉','teyun','遗址'],
    [1100,1460,-79.07,-8.11,'昌昌古城','Chan Chan|奇穆都城','秘鲁特鲁希略附近',366,'都城',['奇穆王国','Chimor','Chimu Empire']],
    [1440,1532,-71.98,-13.52,'库斯科','Qusqu|Qosqo|Cusco|Cuzco','秘鲁库斯科',273,'都城',['印加帝国','Inca Empire']],
    [1533,1533,-71.98,-13.52,'库斯科','Cuzco|Cusco|Qusqu','秘鲁库斯科','cuzco1533','西班牙军队占领的城市'],
    [1534,1644,-71.98,-13.52,'库斯科','Cuzco|Cusco|Qusqu','秘鲁库斯科',273],
    [1450,1520,-72.55,-13.16,'马丘比丘遗址','Machu Picchu|Machupicchu','秘鲁乌鲁班巴河谷',274,'遗址'],
    [1535,1644,-77.03,-12.05,'诸王之城','Ciudad de los Reyes|Lima|利马','秘鲁利马',500],
    [1535,1644,-78.51,-0.22,'基多','San Francisco de Quito|Quito','厄瓜多尔基多',2],
    [1545,1644,-65.75,-19.59,'波托西','Potosí|Villa Imperial de Potosí','玻利维亚波托西',420],
    [1549,1644,-38.51,-12.97,'萨尔瓦多','Salvador da Bahia|São Salvador|Bahia','巴西萨尔瓦多',309],
    [1533,1644,-75.55,10.42,'卡塔赫纳','Cartagena de Indias|Cartagena','哥伦比亚卡塔赫纳',285],
  ]);
  region('oceania',[
    [-43000,-38000,143.11,-33.74,'芒戈湖遗址','Lake Mungo|Willandra','澳大利亚新南威尔士州','munga','遗址'],
    [-8270,-7960,144.33,-5.78,'库克沼泽遗址','Kuk Swamp|Wahgi Valley','巴布亚新几内亚西高地省','kuk','遗址'],
    [-5000,-4490,144.33,-5.78,'库克沼泽遗址','Kuk Swamp|Wahgi Valley','巴布亚新几内亚西高地省','kuk','遗址'],
    [-2400,-2030,144.33,-5.78,'库克沼泽遗址','Kuk Swamp|Wahgi Valley','巴布亚新几内亚西高地省','kuk','遗址'],
    [-930,-820,168.38,-17.79,'特乌马拉皮塔墓地遗址','Teouma|Lapita','瓦努阿图埃法特岛','teouma','遗址'],
    [-4000,1644,141.81,-38.14,'布吉比姆水产养殖遗址','Budj Bim|Gunditjmara','澳大利亚维多利亚州西南部',1577,'遗址'],
    [1200,1500,158.33,6.84,'南马都尔王廷遗址','Nan Madol|Nanmatal','密克罗尼西亚联邦波纳佩岛',1503,'王廷遗址',['绍德勒王朝','Saudeleur Dynasty']],
    [1400,1644,-175.12,-21.18,'拉帕哈王廷遗址','Lapaha|Muʻa|Mua','汤加汤加塔布岛','lapaha','王廷遗址',['图伊汤加','Tuʻi Tonga','Tuʻi Tonga Empire','Tu’i Tonga','Tu’i Tonga Empire']],
    [1290,1320,174.06,-41.51,'怀劳河口遗址','Te Pokohiwi-o-Kupe|Wairau Bar','新西兰南岛马尔伯勒','wairau','遗址'],
    [1100,1300,-172.32,-13.74,'普莱梅莱石台遗址','Pulemelei Mound','萨摩亚萨瓦伊岛','samoa','遗址'],
    [1400,1600,-172.32,-13.74,'普莱梅莱石台遗址','Pulemelei Mound','萨摩亚萨瓦伊岛','samoa','遗址'],
    [1450,1600,-109.28,-27.13,'汤加里基祭台遗址','Ahu Tongariki|Rapa Nui|复活节岛','智利拉帕努伊岛',715,'遗址'],
    [1601,1630,168.26,-17.68,'罗伊·马塔酋长住地遗址','Mangaas|Chief Roi Mata','瓦努阿图埃法特岛芒加斯',1280,'遗址'],
  ]);

  // All Pleiades rows use approximate name-attestation periods. Display one
  // name per site per year, with additional attested forms in the search index.
  // At manually edited city sites even out-of-period source rows are suppressed:
  // a conventional broad corpus period can predate the founding of a city.
  const curated=records.slice();
  const mettisFrom=511;
  for (const [from,to,name,modern,lon,lat,zone,id,nameId,aliases] of window.PLEIADES_PLACE_ROWS) {
    if (curated.some(p=>Math.abs(p.lon-lon)<.075&&Math.abs(p.lat-lat)<.075)) continue;
    // The local Mettis chronology overlaps the broad late Roman name period.
    const nameTo=id==='108927' && nameId==='divo-durimedio-matricorum' ? Math.min(to,mettisFrom-1) : to;
    if(from>nameTo)continue;
    records.push({from,to:nameTo,name,modern,lon,lat,zone,aliases,kind:'古城邑 · 分期著录',world:true,rank:4,minZoom:3,
      nameBasis:/\p{Script=Han}/u.test(name)?'按分期著录的古名中文译写':'古名的文献著录分期',
      source:'Pleiades · 古名原文与年代（CC BY 3.0）',
      sourceUrl:'https://pleiades.stoa.org/places/'+id+'/'+nameId,
      license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'});
  }
  region('europe',[
    [mettisFrom,925,6.1742,49.1181,'梅蒂斯','Mettis|Metz|梅斯|Divodurum|Divo Durimedio Matricorum|Divo Dvrimedio Matricorvm|梅迪奥马特里基人的迪沃杜鲁姆','法国梅斯','mettis'],
  ]);
  function seatPoint(row) {
    return {...row,kind:row.kind||'都城',aliases:row.aliases||[],world:true,rank:1,major:true,
      nameBasis:'历史地名',capitalPolities:[row.polity]};
  }
  const curatedSeats=(window.CURATED_WORLD_CAPITALS||[]).map(seatPoint);
  const importedSeats=(window.WORLD_CAPITAL_RECORDS||[]).map(seatPoint);
  const catalog=[...records,...curatedSeats,...importedSeats];
  const years=[...new Set(catalog.flatMap(p=>[p.from,p.to===-1?1:p.to+1]))].filter(y=>y<=1644).sort((a,b)=>a-b);
  const polityKey=region=>(region.originalName||'').replace(/^\((.*)\)$/,'$1');
  const inYear=(p,year)=>p.from<=year&&year<=p.to;
  function sameSite(a,b) {
    if(Math.abs(a.lon-b.lon)>.09 || Math.abs(a.lat-b.lat)>.09)return false;
    const names=[a.name,...a.aliases];
    return [b.name,...b.aliases].some(n=>names.includes(n));
  }
  function worldPlacesAt(year,regions) {
    if(year>=1645)return window.modernPlacesAt?.(year,regions)||[];
    regions ??= window.worldRegionsAt?.(year);
    if (!Number.isInteger(year)||!year||year< -1700000||year>1644) return [];
    const places=records.filter(p=>inYear(p,year));
    const active=new Map(regions?.filter(r=>!r.groupedPolities).map(r=>[polityKey(r),r.name]));
    const covered=new Set(places.flatMap(p=>p.capitalPolities||[]));
    for(const layer of [curatedSeats,importedSeats]){
      // A seat can be attested for years that lack a surviving territorial outline.
      const seats=layer.filter(p=>inYear(p,year)&&!covered.has(p.polity));
      for(const p of seats){
        covered.add(p.polity);
        const owner=active.get(p.polity)||window.worldRegionsAt?.labelFor(p.polity)||p.polity;
        const i=places.findIndex(other=>sameSite(p,other));
        if(i<0){places.push({...p,capitalOf:owner});continue;}
        const old=places[i];
        if(old.capitalPolities){
          if(old.capitalPolities.includes(p.polity))continue;
          // One map pin can be the seat of multiple jurisdictions.
          places[i]={...old,capitalPolities:[...old.capitalPolities,p.polity],
            capitalOf:[...new Set([...old.capitalOf.split('／'),owner])].join('／'),
            seatRecords:{...old.seatRecords,[p.polity]:p}};
        }else{
          places[i]={...p,modern:p.modern||old.modern,capitalOf:owner,
            aliases:[...new Set([...p.aliases,old.name,...old.aliases])]};
        }
      }
    }
    return places;
  }
  Object.defineProperties(worldPlacesAt,{
    changeYears:{get:()=>window.modernPlacesAt ? [...years,...window.modernPlacesAt.changeYears] : years},
    all:{get:()=>window.modernPlacesAt ? [...catalog,...window.modernPlacesAt.all] : catalog},
  });
  window.worldPlacesAt=worldPlacesAt;
  window.worldPolityFactsAt=(frame,region)=>{
    if(region.groupedPolities)return {capitalStatus:'多个政权合绘，各有政治中心'};
    const originalName=polityKey(region);
    if(originalName==='Holy Roman Empire'&&frame.year>=962&&frame.year<=1250)return {
      capitalStatus:'宫廷巡行，无固定都城',capitalSource:'Len Scales · 中世纪神圣罗马帝国',
      capitalSourceUrl:'https://durham-repository.worktribe.com/OutputFile/2287709#page=4'};
    const capitalPoints=frame.places.filter(p=>p.capitalPolities?.includes(originalName));
    const seats=capitalPoints.map(p=>p.seatRecords?.[originalName]||p);
    const point=seats[0];
    if(!point && originalName==='Ethiopian Empire' && frame.year>=1450 && frame.year<1636)return {
      capitalStatus:'这一时期王廷常迁，本年驻地待考',capitalSource:'《非洲历史学刊》· 埃塞俄比亚的巡行王廷',
      capitalSourceUrl:'https://doi.org/10.1017/S0021853700009488'};
    return point ? {capital:seats.map(p=>p.name).join('、'),capitalPoints,seats,
      capitalKind:point.kind,capitalModern:point.modern,
      capitalSource:point.source,capitalSourceUrl:point.sourceUrl} : {};
  };
})();
