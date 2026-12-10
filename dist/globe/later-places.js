// Later dates are inclusive Gregorian year ends. City points mark the historical
// settlement or administrative seat, not the extent of its prefecture.
(() => {
  'use strict';
  const sources = {
    gaegyeong: ['韩国国史编纂委员会 · 开京','https://contents.history.go.kr/front/tg/print.do?levelId=tg_002_1070&treeId=0200'],
    joseonSeats: ['韩国宪法法院 · 朝鲜初期都城沿革','https://isearch.ccourt.go.kr/st_xml/sdata3/ccourt/xmlData_new/xmlFile/0/010400/1/pdf/e2004m554_2.pdf#page=23'],
    tibet: ['拉萨市城关区政府 · 逻些建都','https://www.cgq.gov.cn/cgqrmzf/zjcg/zjcg.shtml'],
    fuqi: ['《共和年鉴》· 伏俟城','https://www.gonghe.gov.cn/zjgh/ghnj/content_1013653521'],
    balasagun: ['全国哲学社会科学工作办公室 · 西辽都城','https://www.nopss.gov.cn/n/2013/0423/c362474-21247582.html'],
    andong: ['吉林省地方志 · 安东都护府治所','https://dfz.jl.gov.cn/zsjl/201709/t20170904_5216397.html'],
    xincheng: ['抚顺市政府 · 安东都护府迁新城','https://fushun.gov.cn/005/005002/moreinfo_zjfs.html'],
    beiting: ['新疆维吾尔自治区政府 · 北庭故城','https://www.xinjiang.gov.cn/xinjiang/dzdt/202406/3666d2e4c6b64ce7bdff14ba7355eba5.shtml'],
    kuca: ['新疆维吾尔自治区农业农村厅 · 龟兹与安西都护府','https://nynct.xinjiang.gov.cn/xjnynct/c113754/202406/668fcc922a3340df889d740157477119.shtml'],
    ordu: ['德国考古研究院 · 回鹘都城 Ordu-Baliq','https://publications.dainst.org/journals/joga/article/download/4166/7914#page=3'],
    shazhou: ['甘肃省一带一路网 · 敦煌归义军','https://ydyl.gansu.gov.cn/gsydyl/gjjl/whsl/202408/t20240808_21843.html'],
    circuits: ['钱穆《国史大纲》· 唐代方镇治所','https://www.zzrvtc.edu.cn/_upload/article/files/cd/bd/284ff6204f078234ff90cc3ddd25/9eb8ba2e-b4d4-46a1-9897-09fe0e533fb0.pdf#page=277'],
    xiazhou: ['《靖边县志》· 夏州建置与统万城','https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/yls_16204/201405/P020240923614896477450.pdf#page=20'],
    nanjing: ['南京市政府 · 历史沿革', 'https://www.nanjing.gov.cn/zjnj/lsyg/202609/t20260930_5920372.html'],
    jiangning: ['复旦大学／哈佛大学 CHGIS · 上元县沿革', 'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_40548'],
    hongguang: ['南京市地方志 · 南明弘光政权', 'https://dfz.nanjing.gov.cn/ztzl/gcjy/202602/t20260206_5788698.html'],
    beijing: ['北京市地方志 · 建置沿革', 'https://www.bjdsdfz.cn/jcdq.jhtml'],
    kaifeng: ['开封市党史和地方史志研究室 · 开封城的历代沿革', 'https://www.kfdsw.com/index/detail/id/2483.html'],
    xian: ['西安市政府 · 历史沿革', 'https://www.xa.gov.cn/sq/csgk/lsyg/1.html'],
    daxing: ['西安市地方志 · 隋大兴与唐长安', 'https://xadfz.xa.gov.cn/xadq/rwxa/1960625284585664514.html'],
    dashun: ['《西安市志》第一卷 · 崇祯十七年', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923625160882829.pdf#page=92'],
    daxi: ['重庆地方志 · 引《明史·流贼传》', 'https://dfz.cq.gov.cn/fzyd/qk/202311/P020230705825686427818.pdf#page=32'],
    luoyang: ['洛阳市政府 · 历史沿革', 'https://www.ly.gov.cn/mlly/lsyg/'],
    shendu: ['香港中文大学《中国文化研究所学报》· 武周神都', 'https://www.cuhk.edu.hk/ics/journal/articles/v48p035.pdf#page=40'],
    datong: ['大同市政府 · 历史溯源', 'https://www.dt.gov.cn/dtszf/sqgllssy/202510/fdd071b890bb464c841cd2fb5449fe13.shtml'],
    ye: ['《邺城北朝建筑基址的考古学分析》', 'https://img.dpm.org.cn/Uploads/file/2025/11/26/1764139194PdiCkQtMR218985.pdf#page=1'],
    jiangling: ['《太平御览》卷一百五十五 · 都邑', 'https://zh.wikisource.org/zh-hans/太平御覽/0155'],
    ten: ['《中国边疆通史丛书·中国海疆通史》· 五代十国', 'https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/%E4%B8%AD%E5%9B%BD%E8%BE%B9%E7%96%86%E9%80%9A%E5%8F%B2%E4%B8%9B%E4%B9%A6%C2%B7%E4%B8%AD%E5%9B%BD%E6%B5%B7%E7%96%86%E9%80%9A%E5%8F%B2.pdf#page=17'],
    tenNames: ['《十国春秋》卷一百十二 · 地理表', 'https://zh.wikisource.org/zh-hans/十國春秋/卷112'],
    hangzhou: ['杭州上城区年鉴 · 上城概览', 'https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2208/site/attach/0/c65c2518cc7c47c88909c185edcff715.pdf#page=116'],
    hangzhouMing: ['浙江地方志 · 历代余杭的建置沿革', 'https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3095/site/attach/0/54854de3a6064878b357ab55a6f85583.pdf#page=74'],
    yangzhou: ['复旦大学／哈佛大学 CHGIS · 江都县沿革', 'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_42683'],
    guangzhou: ['广州市地方志办公室 · 建置沿革', 'https://www.gzsqw.org.cn/c/sdfzpc/gzgk/39520.jhtml'],
    quanzhou: ['泉州市政府 · 建置沿革', 'https://www.quanzhou.gov.cn/zfb/zjqz/jzyg/200808/t20080827_91181.htm'],
    liao: ['巴林左旗政府 · 辽上京沿革', 'https://www.blzq.gov.cn/zjzq/blzqgk/202605/t20260529_2772088.html'],
    jin: ['故宫博物院 · 金上京会宁府遗址', 'https://www.dpm.org.cn/Uploads/pdf/6182/T00048_00.pdf#page=1'],
    earlyJin: ['故宫博物院 · 金太宗时的皇帝寨与上京','https://www.dpm.org.cn/Uploads/pdf/6182/T00050_00.pdf#page=1'],
    xixia: ['宁夏文旅厅 · 《西夏陵保护规划》', 'https://whhlyt.nx.gov.cn/zwgk/fdzdgknr/tzgg/202405/P020250609549636060930.pdf#page=20'],
    dali: ['云南省民族宗教委 · 段思平', 'https://mzzj.yn.gov.cn/html/2002/yunnanlishiminzurenwu_0101/8266.html'],
    nanzhao: ['天门市政府 · 南诏太和城与羊苴咩城', 'https://www.tianmen.gov.cn/csly/cwh/201611/t20161130_1932107.shtml'],
    shangdu: ['正蓝旗政府 · 元上都遗址', 'https://www.zlq.gov.cn/zlq/mlzlq/ysdwh/ysdyz/a2734909246a4c1290578dd4d88aa954/index.shtml'],
    dadu: ['北京市社会科学界联合会 · 忽必烈兴建元大都', 'https://www.bjskpj.cn/beijing/25-history/18449-2023-06-08-11-57-20'],
    shenyang: ['沈阳市规划资料 · 盛京城沿革', 'https://zrzyj.shenyang.gov.cn/uploadfiles/SYLYJ/2018-06-05/20180605150948_240.pdf#page=10'],
    manchu: ['《清史研究》· 清初迁都考述', 'https://researchmap.jp/twatanuki/published_papers/13540383/attachment_file.pdf#page=8'],
    ming: ['故宫博物院 · 明清帝后世系', 'https://www.dpm.org.cn/court/lineages.html'],
    accession: ['凡尔赛学区历史地理教研资料 · 明代帝王在位年表', 'https://histoire.ac-versailles.fr/IMG/pdf/3-_La_dynastie_Ming.pdf#page=1'],
    tianqi: ['故宫博物院 · 天启皇帝大事年表', 'https://www.dpm.org.cn/court/lineage/226243.html'],
    qing: ['故宫博物院 · 清廷迁都北京', 'https://www.dpm.org.cn/court/event/159873.html'],
    dynasties: ['《重编国语辞典修订本》· 中国历代帝王年表', 'https://dict.revised.moe.edu.tw/appendix.jsp?ID=2&la=0&page=2&powerMode=0&ver=0'],
    yangzhouCourt: ['江苏省住建厅转载《中国建设报》· 南宋扬州行在', 'https://jsszfhcxjst.jiangsu.gov.cn/art/2024/6/28/art_8642_11283256.html'],
    zongze: ['《宋史》卷三百六十 · 宗泽传', 'https://zh.wikisource.org/zh-hans/宋史/卷360'],
    suzong: ['《旧唐书》卷十 · 肃宗本纪', 'https://zh.wikisource.org/zh-hans/舊唐書/卷10'],
    zheng: ['《旧唐书》卷五十四 · 王世充传', 'https://zh.wikisource.org/zh-hans/舊唐書/卷54'],
    taiyuan: ['山西大学云冈学研究院 · 五代十国', 'https://ygx.sxu.edu.cn/portals/15wdsg'],
    songFounder: ['故宫博物院 · 赵匡胤', 'https://www.dpm.org.cn/lemmas/242238.html'],
    yuanRetreat: ['《元史》卷四十七 · 顺帝本纪', 'https://zh.wikisource.org/zh-hans/元史/卷047'],
    northernYuan: ['故宫博物院 · 北元朝', 'https://www.dpm.org.cn/lemmas/239736.html'],
    karakorum: ['联合国教科文组织 · 鄂尔浑河谷文化景观申遗文本', 'https://whc.unesco.org/uploads/nominations/1081rev.pdf#page=154'],
    nanzhaoSites: ['《云南西部洱海区域南诏时期诸城址功能性质的分类归纳》', 'https://www.sinoss.net/uploadfile/2010/1130/7548.pdf#page=1'],
    panyu: ['广州市文物考古研究院 · 海珠区考古调查报告', 'https://wglj.gz.gov.cn/attachment/7/7810/7810594/10253654.pdf#page=10'],
    gansu: ['甘肃省地方史志办公室 · 《甘肃简史》', 'https://www.gsdfszw.org.cn/gsdqzl/gk/202012/P020201204577213580508.pdf#page=120'],
    fuhan: ['《临夏回族自治州志》· 大事记', 'https://www.gsdfszw.org.cn/gssz_58/dyl_69/lxhzzzz_236/201707/P020170706385934821639.pdf#page=15'],
    tongwan: ['《靖边县志》· 大事记', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/yls_16204/201405/P020240923614896477450.pdf#page=18'],
    longcheng: ['朝阳市政府 · 朝阳三燕文化概述', 'https://www.chaoyang.gov.cn/html/CYSZF/202105/0162104991559956.html'],
    gogy: ['吉林省地方志 · 长寿王迁都平壤', 'https://dfz.jl.gov.cn/zsjl/202512/t20251227_9384137.html'],
    balhae: ['吉林省地方志 · 八连城遗址', 'https://dfz.jl.gov.cn/ybjl/201106/t20110607_5217092.html'],
    mingxia: ['重庆市地方志 · 明玉珍', 'https://dfz.cq.gov.cn/zqlswh/rwby_417819/202311/t20231102_12510537.html'],
    seoul: ['首尔市政府 · 首尔的历史', 'https://chinese.seoul.go.kr/关于首尔/首尔的含义/1-历史/'],
    ganghwa: ['江华郡政府 · 江华历史', 'https://www.ganghwa.go.kr/chinese/about/history.jsp'],
    lingnanCourt: ['江门市政府 · 新会历史沿革', 'https://www.jiangmen.gov.cn/newzjqx/jmgk/content/post_3461028.html'],
    xian883: ['陕西省地方志 · 《商洛市志》大事记', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/sls_16207/201405/P020240923607387158891.pdf#page=42'],
    khubilai: ['故宫博物院 · 忽必烈', 'https://www.dpm.org.cn/lemmas/242765.html'],
    liaoFounder: ['故宫博物院 · 耶律阿保机', 'https://www.dpm.org.cn/lemmas/241721.html'],
    liaoCourts: ['北京市文物局 · 辽代五京与四时捺钵', 'https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10831112/2020072009064471747.pdf#page=83'],
    huangtaiji: ['故宫博物院 · 皇太极', 'https://www.dpm.org.cn/lemmas/239616.html'],
    gao: ['云南省民族宗教委 · 高升泰', 'https://mzzj.yn.gov.cn/html/2002/yunnanlishiminzurenwu_0101/8267.html'],
    suiCapital: ['《隋书》卷三 · 炀帝纪上', 'https://zh.wikisource.org/zh-hans/隋書/卷03'],
    suiTravel: ['《隋书》卷四 · 炀帝纪下', 'https://zh.wikisource.org/zh-hans/隋書/卷04'],
    zhuCi: ['《重庆地方志》· 泾原兵变史料', 'https://dfz.cq.gov.cn/fzyd/qk/202311/P020200713777621824654.pdf#page=32'],
    huangchao: ['《长安县志》· 唐代大事记', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923619952680635.pdf#page=49'],
    changsha: ['复旦大学／哈佛大学 CHGIS · 长沙府', 'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_32825'],
    imjin: ['壬辰战争史料 · 年表', 'https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?_fromV2_=&_from_=&courseId=234680941&knowledgeId=741860928&rtag='],
  };

  const places = window.ATLAS_DATED_PLACES;
  function city(modern, lon, lat, rows) {
    for (const [from,to,name,ref,capitalOf,kind] of rows) {
      const [source,sourceUrl] = sources[ref];
      places.push({from,to,name,modern,lon,lat,kind:kind || (capitalOf ? '都城' : '治所'),
        source,sourceUrl,capitalOf});
    }
  }

  // Prefectural seats shown as points at the historic walled cities. These
  // records attest the name of the seat independently of the surrounding polity.
  for (const volume of [40,41,43,44,45,46]) {
    sources['geo'+volume] = ['《明史》卷'+volume+' · 地理志','https://www.hanyuguoxue.com/book/mingshi/'+volume];
  }
  city('江苏苏州古城',120.62,31.31,[[1367,1644,'苏州府','geo40']]);
  city('江苏扬州府城',119.43,32.40,[[1366,1644,'扬州府','geo40']]);
  city('山东济南历下旧城',117.02,36.67,[[1368,1643,'济南府','geo41']]);
  city('山西太原明府城',112.56,37.87,[[1369,1643,'太原府','geo41']]);
  city('四川成都',104.06,30.66,[[1371,1643,'成都府','geo43']]);
  city('重庆渝中旧城',106.58,29.56,[[1371,1643,'重庆府','geo43']]);
  city('江西南昌旧城',115.89,28.68,[[1363,1644,'南昌府','geo43']]);
  city('湖北武汉武昌旧城',114.30,30.55,[[1364,1642,'武昌府','geo44']]);
  city('湖南长沙旧城',112.98,28.19,[
    [1364,1371,'潭州府','geo44'],[1372,1642,'长沙府','geo44']
  ]);
  city('浙江宁波海曙旧城',121.55,29.88,[
    [1368,1380,'明州府','geo44'],[1381,1644,'宁波府','geo44']
  ]);
  city('福建福州旧城',119.30,26.09,[[1368,1644,'福州府','geo45']]);
  city('云南昆明旧城',102.71,25.04,[[1382,1644,'云南府','geo46']]);
  city('云南大理古城',100.16,25.69,[[1382,1644,'大理府','geo46']]);

  city('江苏南京',118.79,32.06,[
    [421,478,'建康','nanjing','刘宋'], [479,501,'建康','nanjing','南齐'],
    [502,548,'建康','nanjing','南梁'], [549,554,'建康','nanjing',null,'城邑'],
    [555,556,'建康','nanjing','南梁'], [557,588,'建康','nanjing','南陈'],
    [620,624,'扬州','nanjing'], [757,757,'江宁郡','nanjing'],
    [920,936,'金陵府','nanjing'], [937,974,'江宁府','nanjing','南唐'],
    [976,1017,'昇州','jiangning'], [1018,1126,'江宁府','jiangning'],
    [1138,1274,'建康府','nanjing',null,'陪都'], [1329,1355,'集庆路','nanjing'],
    [1356,1363,'应天府','nanjing','朱元璋部','治所'], [1364,1367,'应天府','nanjing','吴（朱元璋）'],
    [1368,1420,'应天府','nanjing','明'],
    [1421,1643,'南京','nanjing',null,'留都'], [1644,1644,'南京','hongguang','南明'],
  ]);
  city('山西大同',113.30,40.09,[
    [421,493,'平城','datong','北魏'], [494,520,'平城','datong',null,'旧都'],
    [730,741,'云州','datong'], [758,1043,'云州','datong'],
    [1044,1121,'西京大同府','datong',null,'陪都'], [1125,1287,'大同府','datong'],
    [1288,1373,'大同路','datong'], [1374,1644,'大同府','datong'],
  ]);
  city('河南洛阳汉魏故城',112.63,34.73,[
    [494,533,'洛阳','luoyang','北魏'],
  ]);
  city('河南洛阳隋唐城',112.47,34.68,[
    [605,605,'洛阳','suiCapital',null,'营建中的东京'], [606,615,'洛阳','suiCapital','隋'],
    [616,617,'洛阳','suiTravel',null,'东都'], [618,618,'洛阳','zheng','洛阳隋廷'],
    [619,620,'洛阳','zheng','郑（王世充）'], [657,683,'东都','luoyang',null,'都城'],
    [684,689,'神都','shendu','唐'], [690,704,'神都','shendu','武周'],
    [705,705,'东都','luoyang','唐'], [756,756,'洛阳','suzong','燕（安史）'],
    [757,758,'洛阳','suzong',null,'唐东京'], [904,906,'洛阳','luoyang','唐'],
    [909,912,'洛阳','kaifeng','后梁'], [923,936,'洛阳','taiyuan','后唐'],
    [937,937,'洛阳','kaifeng',null,'京城'],
  ]);
  city('河北临漳邺城遗址',114.62,36.31,[
    [534,549,'邺','ye','东魏'], [550,576,'邺','ye','北齐'],
  ]);
  city('湖北荆州',112.19,30.35,[
    [552,553,'江陵','jiangling','南梁'], [555,586,'江陵','jiangling','西梁'],
    [924,962,'江陵府','tenNames','荆南'],
  ]);
  city('陕西西安汉长安城',108.86,34.35,[
    [534,534,'长安','jiangling','北魏（长安朝廷）'], [535,556,'长安','xian','西魏'], [557,580,'长安','xian','北周'],
    [581,582,'长安','daxing','隋'],
  ]);
  city('陕西西安',108.94,34.26,[
    [583,605,'大兴','daxing','隋'], [606,617,'大兴','daxing',null,'京城'],
    [618,683,'长安','daxing','唐'],
    [684,705,'长安','daxing',null,'京城'], [706,755,'长安','daxing','唐'],
    [756,756,'长安','suzong',null,'燕军占领'], [757,757,'长安','suzong','唐'],
    [758,782,'长安','daxing','唐'], [783,783,'长安','zhuCi',null,'朱泚据城'],
    [784,880,'长安','daxing','唐'], [881,882,'长安','huangchao','齐（黄巢）'],
    [883,883,'长安','xian883','唐','唐军收复的京城'], [884,900,'长安','daxing','唐'],
    [901,902,'长安','daxing',null,'京城'], [903,903,'长安','daxing','唐'],
    [1272,1311,'安西路','xian'], [1312,1368,'奉元路','xian'], [1369,1643,'西安府','xian'],
    [1644,1644,'长安府','dashun','大顺'],
  ]);
  city('河南开封',114.35,34.80,[
    [534,575,'浚仪','kaifeng'], [758,884,'汴州','kaifeng'], [885,906,'汴州','circuits','宣武藩镇','治所'],
    [907,908,'开封府','kaifeng','后梁'], [909,912,'开封府','kaifeng'],
    [913,922,'开封府','kaifeng','后梁'], [923,936,'汴州','kaifeng'],
    [937,937,'汴州','taiyuan','后晋','行在'],
    [938,946,'东京开封府','kaifeng','后晋'], [947,950,'东京开封府','kaifeng','后汉'],
    [951,959,'东京开封府','kaifeng','后周'], [960,1126,'东京开封府','kaifeng','北宋'],
    [1127,1128,'汴京','zongze',null,'南宋留守驻地'],
    [1214,1232,'南京开封府','kaifeng','金'], [1288,1367,'汴梁路','kaifeng'],
    [1368,1377,'开封府','kaifeng',null,'陪都'], [1378,1641,'开封府','kaifeng'],
  ]);
  city('北京西南部蓟城、辽南京与金中都一带',116.35,39.88,[
    [618,741,'幽州','beijing'], [758,937,'幽州','beijing'],
    [938,1121,'燕京','beijing',null,'陪都'], [1153,1213,'中都','beijing','金'],
    [1214,1214,'中都','beijing'], [1215,1263,'燕京','beijing'],
    [1264,1266,'中都','dadu','大蒙古国'],
  ]);
  city('北京元大都、明清北京城一带',116.39,39.92,[
    [1267,1270,'中都','dadu','大蒙古国'], [1271,1271,'中都','dadu','元'],
    [1272,1367,'大都','dadu','元'], [1368,1402,'北平','beijing'],
    [1403,1420,'北京','beijing'], [1421,1643,'北京','beijing','明'],
    [1644,1644,'北京','qing','清'],
  ]);
  city('浙江杭州',120.16,30.21,[
    [907,977,'杭州','ten','吴越'], [978,1128,'杭州','hangzhou'],
    [1129,1137,'临安府','hangzhou'], [1138,1275,'临安府','hangzhou','南宋','行在'],
    [1278,1365,'杭州路','hangzhouMing'], [1366,1644,'杭州府','hangzhouMing'],
  ]);
  city('江苏扬州',119.43,32.40,[
    [607,615,'江都郡','yangzhou'], [616,617,'江都','suiTravel','隋','行在'],
    [626,741,'扬州','yangzhou'], [742,757,'广陵郡','yangzhou'],
    [758,891,'扬州','yangzhou'], [892,906,'扬州','circuits','淮南藩镇','治所'],
    [907,936,'扬州','ten','南吴'], [937,1126,'扬州','yangzhou'],
    [1127,1128,'扬州','yangzhouCourt','南宋','行在'], [1129,1276,'扬州','yangzhou'],
    [1277,1356,'扬州路','yangzhou'],
  ]);
  city('广东广州',113.26,23.13,[
    [421,589,'番禺','panyu'], [917,917,'兴王府','tenNames','大越（刘氏）'],
    [918,970,'兴王府','tenNames','南汉'], [971,1277,'广州','guangzhou'],
    [1279,1367,'广州路','guangzhou'], [1368,1644,'广州府','guangzhou'],
  ]);
  city('广东江门新会崖门水域',113.05,22.25,[[1278,1278,'崖山','lingnanCourt','南宋','行在']]);
  city('福建泉州',118.59,24.91,[
    [711,741,'泉州','quanzhou'], [742,757,'清源郡','quanzhou'], [758,943,'泉州','quanzhou'],
    [949,977,'泉州','quanzhou','清源军','治所'], [978,1277,'泉州','quanzhou'], [1278,1297,'泉州路','quanzhou'],
    [1300,1368,'泉州路','quanzhou'], [1369,1644,'泉州府','quanzhou'],
  ]);
  city('福建福州',119.30,26.09,[
    [909,932,'福州','ten','闽'], [933,942,'长乐府','tenNames','闽'],
  ]);
  city('湖南长沙',112.98,28.19,[
    [896,906,'潭州','circuits','武安藩镇','治所'],
    [907,926,'潭州','tenNames','马楚'], [927,950,'长沙府','changsha','马楚'],
  ]);
  city('山西太原晋阳古城',112.48,37.71,[
    [885,906,'太原府','circuits','河东藩镇','治所'], [907,922,'晋阳','taiyuan','晋','王府驻地'],
    [936,936,'晋阳','taiyuan','后晋'], [951,978,'晋阳','ten','北汉'],
  ]);
  city('四川成都',104.06,30.66,[
    [891,906,'成都府','circuits','西川藩镇','治所'],
    [907,924,'成都','ten','前蜀'], [934,964,'成都','ten','后蜀'],
    [1644,1644,'西京','daxi','大西'],
  ]);
  city('内蒙古巴林左旗辽上京遗址',119.40,43.98,[
    [918,937,'皇都','liao','契丹'], [938,1119,'上京临潢府','liao','契丹／辽'],
  ]);
  city('黑龙江哈尔滨阿城',126.93,45.49,[
    [1124,1137,'皇帝寨','earlyJin','金'], [1138,1152,'上京会宁府','jin','金'],
  ]);
  city('宁夏银川',106.27,38.47,[
    [1038,1192,'兴庆府','xixia','西夏'], [1206,1226,'中兴府','xixia','西夏'],
  ]);
  city('云南大理太和村',100.18,25.63,[[739,778,'太和城','nanzhaoSites','南诏']]);
  city('云南大理古城附近',100.15,25.69,[
    [779,901,'羊苴咩城','nanzhao','南诏'], [937,1093,'羊苴咩城','dali','大理'],
    [1096,1252,'羊苴咩城','dali','大理'],
  ]);
  city('内蒙古正蓝旗元上都遗址',116.18,42.36,[
    [1260,1262,'开平','shangdu','大蒙古国'], [1263,1263,'上都','shangdu','大蒙古国'],
    [1264,1367,'上都','shangdu',null,'夏都'], [1368,1368,'上都','yuanRetreat','北元'],
  ]);
  city('内蒙古克什克腾旗应昌路故城',116.46,43.25,[[1369,1369,'应昌府','yuanRetreat','北元']]);
  city('蒙古国哈尔和林古城',102.84,47.20,[
    [1235,1259,'和林','karakorum','大蒙古国'], [1370,1370,'和林','northernYuan','北元'],
  ]);
  city('甘肃武威',102.63,37.93,[[421,438,'姑臧','gansu','北凉']]);
  city('甘肃临夏',103.15,35.60,[[421,427,'枹罕','fuhan','西秦']]);
  city('陕西靖边统万城遗址',108.85,37.99,[[421,426,'统万城','tongwan','夏']]);
  city('辽宁朝阳',120.45,41.58,[[421,435,'龙城','longcheng','北燕']]);
  city('吉林集安',126.19,41.12,[[421,426,'国内城','gogy','高句丽']]);
  city('朝鲜平壤一带',125.75,39.04,[[427,667,'平壤','gogy','高句丽']]);
  city('黑龙江宁安渤海镇',129.18,44.11,[[794,925,'上京龙泉府','balhae','渤海']]);
  city('吉林珲春八连城遗址',130.29,42.87,[[786,793,'东京龙原府','balhae','渤海']]);
  city('西藏拉萨',91.12,29.66,[[633,841,'逻些','tibet','吐蕃']]);
  city('青海共和石乃亥铁卜加古城',99.58,37.03,[[540,662,'伏俟城','fuqi','吐谷浑']]);
  city('吉尔吉斯斯坦托克马克布拉纳遗址',75.30,42.75,[[1141,1210,'虎思斡耳朵','balasagun','西辽']]);
  city('朝鲜平壤一带',125.75,39.04,[[668,675,'平壤','andong','安东都护府','治所']]);
  city('辽宁辽阳老城',123.18,41.27,[[676,676,'襄平','andong','安东都护府','治所']]);
  city('辽宁抚顺高尔山',123.91,41.89,[[677,697,'新城','xincheng','安东都护府','治所']]);
  city('新疆吐鲁番交河故城',89.06,42.95,[[640,647,'交河','kuca','安西都护府（西州）','治所']]);
  city('新疆库车龟兹故城一带',82.95,41.72,[[692,789,'龟兹','kuca','安西都护府','治所']]);
  city('新疆吉木萨尔北庭故城',89.21,44.10,[
    [702,789,'庭州','beiting','北庭都护府','治所'],
    [960,1126,'北庭','beiting','高昌回鹘','夏都'],
  ]);
  city('蒙古国鄂尔浑河谷哈剌巴剌哈孙遗址',102.66,47.43,[[755,839,'斡耳朵八里','ordu','回鹘']]);
  city('甘肃敦煌',94.66,40.14,[
    [851,909,'沙州','shazhou','归义军','治所'], [914,959,'沙州','shazhou','归义军','治所'],
  ]);
  city('陕西靖边统万城遗址',108.85,37.99,[[881,981,'夏州','xiazhou','定难军','治所']]);
  city('朝鲜开城满月台',126.55,37.98,[
    [919,1231,'开京','gaegyeong','高丽'], [1270,1391,'开京','gaegyeong','高丽'],
    [1392,1393,'开京','gaegyeong','朝鲜'], [1399,1404,'开京','joseonSeats','朝鲜'],
  ]);
  city('韩国江华岛',126.48,37.75,[[1232,1269,'江都','ganghwa','高丽']]);
  city('韩国首尔',126.98,37.57,[
    [1394,1394,'汉阳','seoul','朝鲜'], [1395,1398,'汉城','joseonSeats','朝鲜'],
    [1405,1591,'汉城','seoul','朝鲜'], [1592,1592,'汉城','imjin',null,'日军占领'],
    [1593,1644,'汉城','seoul','朝鲜'],
  ]);
  city('重庆渝中',106.58,29.56,[[1363,1370,'重庆','mingxia','明夏']]);
  city('辽宁新宾赫图阿拉城',124.90,41.72,[[1616,1618,'赫图阿拉','manchu','后金']]);
  city('辽宁抚顺铁背山一带',124.27,41.91,[[1619,1619,'界凡','manchu','后金']]);
  city('辽宁抚顺萨尔浒城遗址',124.26,41.91,[[1620,1620,'萨尔浒','manchu','后金']]);
  city('辽宁辽阳',123.17,41.27,[[1621,1621,'辽阳','manchu','后金']]);
  city('辽宁辽阳东京城遗址',123.26,41.29,[[1622,1624,'东京','manchu','后金']]);
  city('辽宁沈阳',123.45,41.80,[
    [1625,1633,'沈阳','shenyang','后金'], [1634,1635,'盛京','shenyang','后金'],
    [1636,1643,'盛京','shenyang','清'], [1644,1644,'盛京','shenyang',null,'陪都'],
  ]);

  // Use accession years, including the Jing-tai interregnum and restoration.
  // The first year of an era can begin after the accession (e.g. Tianqi).
  const mingRulers = [
    [1368,1397,'朱元璋'],[1398,1401,'朱允炆'],[1402,1423,'朱棣'],[1424,1424,'朱高炽'],
    [1425,1434,'朱瞻基'],[1435,1448,'朱祁镇'],[1449,1456,'朱祁钰'],[1457,1463,'朱祁镇'],
    [1464,1486,'朱见深'],[1487,1504,'朱祐樘'],[1505,1520,'朱厚照'],[1521,1566,'朱厚熜'],
    [1567,1571,'朱载垕'],[1572,1619,'朱翊钧'],[1620,1626,'朱由校','tianqi'],[1627,1643,'朱由检'],
  ];
  const rulerSets = {
    北魏:[[[471,498,'孝文帝'],[499,514,'宣武帝']],'dynasties'],
    隋:[[[581,603,'杨坚'],[604,616,'杨广']],'dynasties'],
    唐:[[[618,625,'李渊'],[626,648,'李世民'],[649,682,'李治'],[712,755,'李隆基'],
      [756,761,'李亨'],[762,778,'李豫'],[779,804,'李适'],[904,906,'李柷']],'dynasties'],
    武周:[[[690,704,'武则天']],'shendu'], 后晋:[[[936,941,'石敬瑭']],'taiyuan'],
    北宋:[[[960,975,'赵匡胤','songFounder'],[976,996,'宋太宗'],[997,1021,'宋真宗'],
      [1022,1062,'宋仁宗'],[1063,1066,'宋英宗'],[1067,1084,'宋神宗'],
      [1085,1099,'宋哲宗'],[1100,1124,'宋徽宗']],'dynasties'],
    南宋:[[[1127,1161,'赵构'],[1278,1278,'赵昺','lingnanCourt']],'hangzhou'],
    契丹:[[[916,925,'耶律阿保机']],'liaoFounder'],
    大理:[[[937,943,'段思平']],'dali'], '大中（高升泰）':[[[1094,1095,'高升泰']],'gao'],
    大蒙古国:[[[1260,1270,'忽必烈']],'khubilai'], 元:[[[1271,1293,'忽必烈']],'khubilai'],
    明夏:[[[1363,1365,'明玉珍'],[1366,1370,'明升']],'mingxia'],
    明:[mingRulers,'accession'], 南明:[[[1644,1644,'朱由崧']],'hongguang'],
    大顺:[[[1644,1644,'李自成']],'dashun'], 大西:[[[1644,1644,'张献忠']],'daxi'],
    后金:[[[1616,1625,'努尔哈赤'],[1626,1635,'皇太极','huangtaiji']],'qing'],
    清:[[[1636,1642,'皇太极','huangtaiji'],[1643,1644,'福临']],'qing'],
  };

  // Rows describe the selected year; the same place can have a different
  // constitutional role under the next dynasty, or even under the same one.
  const descriptions = {
    北魏:[[421,493,'平城的宫城、京城与外郭构成拓跋魏的都城。','datong'],
      [494,533,'孝文帝迁都后，北魏在汉魏洛阳故城营建都城。','luoyang']],
    东魏:[[534,549,'高氏掌握的东魏以漳水流域的邺城为政治中心。','ye']],
    西魏:[[535,556,'西魏建都于汉长安城一带，北周继用这座旧城。','xian']],
    北齐:[[550,576,'邺城南城是北齐宫城所在地，今临漳仍保存北朝建筑遗址。','ye']],
    北周:[[557,580,'北周以关中长安为都。其城址在后来的隋唐长安城西北。','xian']],
    刘宋:[[421,478,'刘氏宋沿用建康为都城，自长江下游统治南方。','nanjing']],
    南齐:[[479,501,'萧氏齐承接刘宋，在建康建都。','nanjing']],
    南梁:[[502,548,'梁与宋、齐一脉相承，以建康为都。','nanjing'],
      [552,553,'梁元帝在江陵即位，朝廷驻长江中游。','jiangling']],
    西梁:[[555,586,'萧詧及其后继者据江陵，史称西梁。','jiangling']],
    南陈:[[557,588,'陈是定都建康的六朝中最后一个政权。','nanjing']],
    隋:[[581,582,'隋初沿用北周在关中的长安旧城。','daxing'],
      [583,605,'隋另建大兴城，将西汉以来的长安都址移至龙首原以南。','daxing'],
      [606,615,'隋炀帝营建的东京洛阳在大业二年完工，关中仍保留大兴城。','suiCapital'],
      [616,617,'炀帝南下驻江都，留守官员分守关中、洛阳。','suiTravel']],
    唐:[[618,683,'唐以隋大兴城为京城，将它改称长安。','daxing'],
      [756,756,'肃宗在灵武即位。这年冬，长安与洛阳都在安史叛军控制下。','suzong'],
      [757,757,'唐军在这一年先收复长安，继而收复洛阳。','suzong'],
      [883,883,'唐军收复长安；僖宗当时仍在蜀地。','xian883'],
      [904,906,'唐末朝廷从关中迁到洛阳。','luoyang']],
    武周:[[690,704,'武则天以周为国号，以神都洛阳为都城，设明堂于宫城。','shendu']],
    后梁:[[907,922,'后梁先以汴州置开封府，随后迁到洛阳，又迁回开封。','kaifeng']],
    后唐:[[923,936,'后唐在洛阳设朝廷，汴地复称汴州。','kaifeng']],
    后晋:[[936,937,'石敬瑭在晋阳受册称帝，此后进入洛阳，又移驻汴州。','taiyuan'],
      [938,946,'后晋将汴州升为东京开封府，以洛阳为西京。','kaifeng']],
    后汉:[[947,950,'后汉沿用东京开封府为国都。','kaifeng']],
    后周:[[951,959,'郭威在东京建周，后周继续以开封为都。','kaifeng']],
    南唐:[[937,974,'南唐建国时在金陵置江宁府，以这里为首都。','nanjing']],
    北宋:[[960,1126,'北宋沿用五代东京开封府为首都，汴河连接京城与东南漕运。','kaifeng']],
    南宋:[[1127,1128,'高宗驻跸扬州，以扬州为行在。','yangzhouCourt'],
      [1138,1275,'宋廷以临安为行在。钱塘、仁和两县同为临安府治所在。','hangzhou'],
      [1278,1278,'赵昺的行朝移至新会崖山。图上标出行在所在水域。','lingnanCourt']],
    契丹:[[918,937,'契丹初筑皇都于今内蒙古巴林左旗。','liao'],
      [938,1119,'契丹统治者依时节迁徙行营，上京属于多京体制。','liaoCourts']],
    辽:[[947,1119,'辽设多座京城，皇帝随四时捺钵迁徙，在行营处理政务。','liaoCourts']],
    金:[[1115,1152,'女真完颜氏在今阿城一带建都，后称上京会宁府。','jin'],
      [1153,1213,'海陵王将金朝都城迁至燕京，改称中都。','beijing'],
      [1214,1232,'金朝南迁，以原北宋京城开封为南京。','kaifeng']],
    西夏:[[1038,1226,'西夏都城位于贺兰山东麓的银川平原，王陵分布在城西山前。','xixia']],
    大理:[[937,1093,'段思平建立大理国，以洱海西侧的羊苴咩城为都。','dali'],
      [1096,1252,'高升泰去世后，段氏重新即位。','gao']],
    南诏:[[739,778,'皮逻阁在太和城建都，城址位于洱海西岸。','nanzhaoSites'],
      [779,901,'南诏迁都羊苴咩城，太和城不再是王都。','nanzhaoSites']],
    大蒙古国:[[1235,1259,'窝阔台时，蒙古政权在鄂尔浑河谷建成和林城。','karakorum']],
    元:[[1271,1271,'忽必烈定国号为大元，此时今天北京的都城仍称中都。','dadu'],
      [1272,1367,'大都是元朝都城，上都也是皇帝季节性驻跸的都城。','shangdu']],
    北元:[[1368,1369,'元廷退出大都，先驻上都，后移至应昌。','yuanRetreat'],
      [1370,1370,'明军进入应昌后，元太子退至和林继位，仍沿用大元国号。','northernYuan']],
    明:[[1368,1420,'朱元璋在应天府称帝。明朝前期的首都位于今南京。','nanjing'],
      [1421,1643,'明迁都北京后仍保留南京为留都，形成南北两京。','nanjing']],
    后金:[[1616,1635,'努尔哈赤建立后金，初都赫图阿拉，随后数次迁都至辽沈一带。','qing']],
    清:[[1636,1643,'皇太极在盛京称帝，定国号为大清。','huangtaiji'],
      [1644,1644,'清廷在顺治元年从盛京迁至北京，由顺治帝福临在京举行登极礼。','qing']],
    南明:[[1644,1644,'福王朱由崧在南京即位，次年改元弘光。','hongguang']],
    大顺:[[1644,1644,'李自成改西安府为长安府。在北京撤军后，大顺朝廷回到关中。','dashun']],
    大西:[[1644,1644,'张献忠在成都称帝，定国号大西，将成都称作西京。','daxi']],
    明夏:[[1363,1370,'明玉珍建夏于重庆，后由其子明升继位。','mingxia']],
  };

  window.laterPolityFactsAt = (frame, name) => {
    const info = {};
    const description = descriptions[name]?.find(([from,to]) => from <= frame.year && frame.year <= to);
    if (description) {
      info.summary = description[2];
      [info.factsSource,info.factsSourceUrl] = sources[description[3]];
    }
    const capital = frame.places.find(p => !p.world && p.capitalOf && p.capitalOf.split('／').includes(name));
    if (capital) {
      info.capital = capital.name;
      info.capitalPoints = [capital];
      info.capitalKind = capital.kind;
      info.capitalModern = capital.modern;
      info.capitalSource = capital.source;
      info.capitalSourceUrl = capital.sourceUrl;
    }
    const rulerSet = rulerSets[name];
    const ruler = rulerSet?.[0].find(([from,to]) => from <= frame.year && frame.year <= to);
    if (ruler) {
      info.ruler = ruler[2];
      [info.rulerSource,info.rulerSourceUrl] = sources[ruler[3] || rulerSet[1]];
    }
    return info;
  };
})();
