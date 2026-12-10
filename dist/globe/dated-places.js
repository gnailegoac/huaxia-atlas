// Inclusive years, using the atlas's BCE/CE convention. Coordinates inherited from
// a dated gazetteer entry locate a site; each interval separately dates its name or role.
(() => {
  'use strict';
  const byYear = new Map(window.ATLAS.frames.map(frame => [frame.year, frame]));
  const sources = {
    zhoukoudian: ['北京市房山区 · 周口店遗址', 'https://www.bjfsh.gov.cn/zjfs/lswh/wwbh/201905/t20190505_39962022_fs.shtml'],
    jiahu: ['河南博物院 · 贾湖遗址测年', 'https://www.chnmus.net/ch/collection/appraise/details.html?id=512158961319772606'],
    liangzhu: ['联合国教科文组织 · 良渚古城遗址', 'https://whc.unesco.org/en/list/1592/'],
    taosi: ['联合国教科文组织 · 陶寺遗址研究', 'https://whc.unesco.org/document/104639#page=92'],
    erlitou: ['河南省 · 二里头遗址考古发现', 'https://english.henan.gov.cn/2023/03-22/2711850.html'],
    panlong: ['湖北省文化和旅游厅 · 盘龙城遗址', 'https://wlt.hubei.gov.cn/bmdt/ztzl/zshb/201912/t20191226_1799411.shtml'],
    yin: ['安阳市殷都区 · 殷墟', 'https://www.yindu.gov.cn/2023/06-15/2863089.html'],
    zhou: ['洛阳市 · 历代都邑沿革', 'https://oss.ly.gov.cn/lyswhgdhlyj/upload/20240723/297ed34a90d832350190dd810af40005.pdf#page=23'],
    yong: ['《陕西省志》· 秦都沿革', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923612415835766.pdf#page=59'],
    xianyang: ['《咸阳市渭城区志》', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923609330993780.pdf#page=32'],
    handan: ['河北省文物局 · 赵邯郸故城', 'https://wenwu.hebei.gov.cn/system/2023/10/16/030257948.shtml'],
    zheng: ['新郑市 · 郑韩故城', 'https://www.xinzheng.gov.cn/jqjd.jhtml'],
    annals: ['《史记·秦始皇本纪》', 'https://ctext.org/shiji/qin-shi-huang-ben-ji/zhs'],
    shouchun: ['寿县 · 历史文化', 'https://www.shouxian.gov.cn/zjsx/lswh/index.html'],
    chanan: ['《长安县志》· 西周至民国大事年表', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923619952680635.pdf#page=47'],
    luoyang: ['洛阳市 · 历史沿革', 'https://www.ly.gov.cn/mlly/lsyg/'],
    xu: ['许昌市 · 历史沿革', 'https://xuchang.gov.cn/zjxc/walkIntoXC.html'],
    wu: ['南京市地方志 · 东吴两次迁都', 'https://dfz.nanjing.gov.cn/gzdt/202403/t20240315_4186987.html'],
    ye: ['南京市建邺区 · 历史沿革', 'https://www.njjy.gov.cn/zjjy/lsyg/'],
    kang: ['《南京历史地名沿革简况》', 'https://dfz.nanjing.gov.cn/ztzl/njdqs/njszbnk/201411/P020181020771278751920.pdf'],
    shu: ['《三国志·蜀书·后主传》', 'https://zh.wikisource.org/wiki/三國志/卷33'],
    chengdu: ['四川大学学报 · 成都城池变迁史考述', 'https://journal.scu.edu.cn/info/1109/12075.htm'],
    xian: ['《西安市志》· 长安城沿革', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201711/P020240923626792713048.pdf#page=99'],
    shouchun257: ['《三国志·魏书·诸葛诞传》', 'https://www.shidianguji.com/book/LS0004/chapter/1j7fnuvkb633u_172'],
    ping: ['大同市 · 人文大同', 'https://www.dt.gov.cn/dtszf/sqgllssy/202510/2f0c0525819a4af3ae0ba42eb47ad053.shtml'],
    guzang: ['张掖市地方史志 · 北凉迁都姑臧', 'https://www.zhangye.gov.cn/szb/dzdt/gjzy/202409/t20240911_1287141.html'],
    fuhan: ['国家社科基金 · 西秦枹罕城', 'https://www.nopss.gov.cn/BIG5/n1/2017/0627/c360282-29366242.html'],
    tongwan: ['《靖边县志》· 统万城', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/yls_16204/201405/P020240923615162308542.pdf#page=17'],
    longcheng: ['朝阳市 · 三燕龙城', 'https://chaoyang.gov.cn/html/CYSZF/202105/0162104991559956.html'],
  };
  const records = [];
  function add(from, to, point, sourceId, overrides = {}) {
    if (!point) throw new Error('Missing gazetteer entry for ' + sourceId);
    const [source, sourceUrl] = sources[sourceId];
    records.push({...point, ...overrides, from, to, source, sourceUrl});
  }
  const site = (year, name) => byYear.get(year).places.find(p => p.name === name);
  // Rounded archaeological periods. They date the occupation, not a state's borders.
  add(-698000,-198000,site(-500000,'周口店遗址'),'zhoukoudian');
  add(-7000,-5800,site(-6500,'贾湖遗址'),'jiahu');
  add(-3300,-2300,site(-3200,'良渚古城遗址'),'liangzhu');
  add(-2300,-1900,site(-2200,'陶寺遗址'),'taosi');
  add(-1750,-1530,site(-1650,'二里头遗址'),'erlitou');
  add(-1500,-1200,site(-1450,'盘龙城遗址'),'panlong');
  add(-1300,-1047,site(-1200,'殷'),'yin');
  add(-1040,-771,site(-1000,'成周'),'zhou');
  add(-770,-520,site(-600,'王城'),'zhou');
  add(-519,-315,site(-1000,'成周'),'zhou',{kind:'都城'});
  add(-314,-257,site(-600,'王城'),'zhou');
  add(-677,-384,site(-600,'雍'),'yong');
  add(-350,-208,site(-260,'咸阳'),'xianyang');
  add(-386,-229,site(-260,'邯郸'),'handan');
  add(-769,-231,site(-260,'郑'),'zheng');
  add(-260,-226,site(-260,'大梁'),'annals');
  add(-260,-222,site(-260,'临淄'),'annals');
  add(-260,-227,site(-260,'蓟'),'annals');
  add(-241,-224,{name:'郢（寿春）',modern:'安徽寿县',lon:116.78,lat:32.58,kind:'都城'},'shouchun');
  add(-228,-223,{name:'代',modern:'河北蔚县代王城一带',lon:114.70,lat:39.89,kind:'都邑'},'annals');
  add(-200,8,site(-195,'长安'),'chanan');
  add(9,22,site(15,'常安'),'chanan');
  add(23,23,site(-195,'长安'),'chanan',{kind:'城邑'});
  add(24,24,site(-195,'长安'),'chanan');
  add(25,189,site(-195,'长安'),'chanan',{kind:'城邑'});
  add(25,189,site(100,'雒阳'),'luoyang');
  add(190,219,site(100,'雒阳'),'luoyang',{kind:'城邑'});
  add(190,194,site(-195,'长安'),'chanan');
  add(195,312,site(-195,'长安'),'xian',{kind:'城邑'});
  add(313,315,site(-195,'长安'),'xian');
  add(316,350,site(-195,'长安'),'xian',{kind:'城邑'});
  add(351,384,site(360,'长安'),'xian');
  add(417,420,site(-195,'长安'),'xian',{kind:'城邑'});
  add(196,219,site(200,'许'),'xu');
  add(220,220,site(200,'许'),'xu',{kind:'城邑'});
  add(221,420,site(200,'许'),'xu',{name:'许昌',kind:'城邑'});
  add(220,310,site(250,'洛阳'),'luoyang');
  add(311,420,site(250,'洛阳'),'luoyang',{kind:'城邑'});
  add(37,220,site(250,'成都'),'chengdu',{kind:'城邑'});
  add(221,262,site(250,'成都'),'shu');
  add(263,303,site(250,'成都'),'chengdu',{kind:'城邑'});
  add(257,257,{name:'寿春',modern:'安徽寿县',lon:116.78,lat:32.57,kind:'诸葛诞据城'},'shouchun257');
  add(304,346,site(250,'成都'),'chengdu');
  add(347,420,site(250,'成都'),'chengdu',{kind:'城邑'});
  const nanjing = site(250,'建业');
  add(211,211,nanjing,'wu',{name:'秣陵',kind:'治所'});
  add(212,220,nanjing,'wu',{kind:'治所'});
  add(221,228,nanjing,'wu',{kind:'城邑'});
  add(229,264,nanjing,'wu');
  add(265,265,nanjing,'wu',{kind:'城邑'});
  // The annals date the return to the twelfth lunar month without specifying a day.
  add(266,266,nanjing,'wu',{kind:'城邑'});
  add(267,279,nanjing,'wu');
  const wuchang = {name:'武昌',modern:'湖北鄂州',lon:114.88,lat:30.40,kind:'都城'};
  add(221,228,wuchang,'wu');
  add(265,265,wuchang,'wu');
  add(266,266,wuchang,'wu',{kind:'城邑'});
  add(280,280,nanjing,'ye',{name:'秣陵',kind:'城邑'});
  add(281,281,nanjing,'ye',{kind:'城邑'});
  add(282,312,site(290,'建邺'),'ye');
  add(313,316,site(360,'建康'),'kang',{kind:'城邑'});
  add(317,420,site(360,'建康'),'kang');
  add(398,420,site(419,'平城'),'ping');
  add(412,420,site(419,'姑臧'),'guzang');
  add(412,420,site(419,'枹罕'),'fuhan');
  add(418,420,site(419,'统万城'),'tongwan');
  add(409,420,site(419,'龙城'),'longcheng');
  window.ATLAS_DATED_PLACES = records;
})();
