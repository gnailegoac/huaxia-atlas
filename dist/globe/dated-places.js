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
    wuSeats: ['鄂州市政府 · 孙权与古武昌','https://www.ezhou.gov.cn/zjez/ezrw/ezrj/201501/t20150114_44732.html'],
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
    hao: ['全国哲学社会科学工作办公室 · 中国古代都城的选址与布局','https://www.nopss.gov.cn/n1/2023/0809/c448861-40053347.html'],
    linyi: ['《临淄区志》· 齐国故城遗址','https://shandong-chorography.org/database/c34/section/3/article/686/'],
    lu: ['国家发展改革委 · 曲阜鲁国故城','https://www.ndrc.gov.cn/xwdt/ztzl/dyhgjwhgy/202209/t20220923_1336042.html'],
    chen: ['周口市政府 · 陈楚故都','https://www.zhoukou.gov.cn/page_pc/zjzk/zkyx/zkwh/articleACF41A511BBE4623AF13F9D690E24BE9.html'],
    chuChen: ['淮南日报 · 楚国迁都史','https://hnrb.huainannet.com/attachment/202411/22/11500dec-0ab9-495c-9a02-f67fe142a80d.pdf#page=1'],
    cao: ['最高人民法院 · 古邑陶','https://www.court.gov.cn/jianshe/xiangqing/67112.html'],
    weiSeats: ['濮阳市政府 · 卫都朝歌、帝丘','https://www.puyang.gov.cn/channel/list/18.html'],
    liang: ['郑州市文物局 · 魏都安邑与大梁','https://wwj.zhengzhou.gov.cn/country/3174937.jhtml'],
    qinEarly: ['宝鸡市政府 · 早期秦都沿革','https://www.baoji.gov.cn/col26/col95/201506/t20150629_10323.html'],
    yueyang: ['宝鸡市政府 · 秦献公迁都栎阳','https://www.baoji.gov.cn/col26/col95/201408/t20140815_10274.html'],
    ancientShu: ['全国哲学社会科学工作办公室 · 先秦蜀国的都城和疆域','https://www.nopss.gov.cn/n/2013/0419/c362367-21203630.html'],
    nanyue: ['南越王博物院 · 南越国宫署遗址','https://www.nywmuseum.org.cn/Exhibition/BDetails/jbcl?nid=7695'],
    ying: ['湖北省文化和旅游厅 · 纪郢沿革','https://wlt.hubei.gov.cn/bmdt/ztzl/zshb/201912/t20191226_1799529.shtml'],
    suiyang: ['商丘市梁园区法院 · 春秋宋都睢阳','https://lyqfy.hncourt.gov.cn/public/detail.php?id=567'],
    xintian: ['山西晚报 · 侯马晋国遗址','https://www.sxwbs.com/detail/f588bc85d156463b9076697d2c13976f?contentType=1'],
    yangdi: ['禹州市政府 · 阳翟建置沿革','https://www.yuzhou.gov.cn/yzgk/002002/20150208/f716dc2b-9262-4f91-a83d-2254e86fbf90.html'],
    wandu: ['吉林省地方志 · 高句丽迁都丸都山城','https://dfz.jl.gov.cn/zsjl/201809/t20180921_5216604.html'],
    liubei: ['《三国志》卷三十二 · 先主传','https://zh.wikisource.org/wiki/三國志/卷32'],
    xiangyu: ['汉中市地方志办公室 · 《史记·高祖本纪》','https://hzdqw.hanzhong.gov.cn/hzdfz/zjsy/202603/221dbd3775ba4970ad11cdaead2bed1d.shtml'],
    gongsun: ['《咸阳市志》· 公孙述','https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923610952878171.pdf#page=145'],
    warlords: ['《三国志》卷六 · 袁绍、袁术、刘表传','https://zh.wikisource.org/wiki/三國志/卷06'],
    governors: ['《三国志》卷八 · 公孙氏、张鲁传','https://zh.wikisource.org/wiki/三國志/卷08'],
    liuzhang: ['天门市政府 · 刘焉与益州州治','https://www.tianmen.gov.cn/zjtm/tmwh/tmmr/201604/t20160419_1930867.shtml'],
    changanZhao: ['《未央区志》· 刘曜迁都长安','https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923622533021818.pdf#page=63'],
    yeSeats: ['文化和旅游部 · 邺城与十六国都城','https://www.mct.gov.cn/ggfw/zyjzzt/zhanlan/zhanlanwqhg/201908/t20190822_845846.html'],
    westLiang: ['丝绸之路（敦煌）国际文化博览会 · 李暠迁都','https://www.gswbj.gov.cn/a/2023/02/16/16474.html'],
    frontLiang: ['张掖市史志办公室 · 前凉与北凉','https://www.zhangye.gov.cn/szb/dzdt/gjzy/202609/t20260930_1591866.html'],
  };
  const records = [];
  function add(from, to, point, sourceId, overrides = {}) {
    if (!point) throw new Error('Missing gazetteer entry for ' + sourceId);
    const [source, sourceUrl] = sources[sourceId];
    records.push({...point, ...overrides, from, to, source, sourceUrl});
  }
  const site = (year, name) => byYear.get(year).places.find(p => p.name === name);
  function seat(from,to,owner,name,modern,lon,lat,sourceId,kind='都城') {
    add(from,to,{name,modern,lon,lat,capitalOf:owner,kind},sourceId);
  }
  // Rounded archaeological periods. They date the occupation, not a state's borders.
  add(-698000,-198000,site(-500000,'周口店遗址'),'zhoukoudian');
  add(-7000,-5800,site(-6500,'贾湖遗址'),'jiahu');
  add(-3300,-2300,site(-3200,'良渚古城遗址'),'liangzhu');
  add(-2300,-1900,site(-2200,'陶寺遗址'),'taosi');
  add(-1750,-1530,site(-1650,'二里头遗址'),'erlitou');
  add(-1500,-1200,site(-1450,'盘龙城遗址'),'panlong');
  add(-1300,-1047,site(-1200,'殷'),'yin');
  add(-1046,-771,site(-1000,'镐京'),'hao',{capitalOf:'周'});
  add(-1040,-771,site(-1000,'成周'),'zhou');
  add(-770,-520,site(-600,'王城'),'zhou');
  add(-519,-315,site(-1000,'成周'),'zhou',{kind:'都城'});
  add(-314,-257,site(-600,'王城'),'zhou');
  add(-677,-384,site(-600,'雍'),'yong');
  seat(-750,-715,'秦','汧渭之会','陕西宝鸡汧渭交汇一带',107.22,34.37,'qinEarly');
  seat(-714,-678,'秦','平阳','陕西宝鸡陈仓区阳平一带',107.45,34.36,'qinEarly');
  seat(-383,-351,'秦','栎阳','陕西西安阎良栎阳城遗址',109.31,34.64,'yueyang');
  add(-350,-208,site(-260,'咸阳'),'xianyang');
  add(-386,-229,site(-260,'邯郸'),'handan');
  add(-769,-231,site(-260,'郑'),'zheng');
  // The date of Wei's move under King Hui is disputed; keep the intervening years open.
  seat(-403,-365,'魏','安邑','山西夏县禹王城一带',111.19,35.18,'liang');
  add(-339,-226,site(-260,'大梁'),'liang',{capitalOf:'魏'});
  add(-750,-285,site(-260,'临淄'),'linyi',{capitalOf:'齐'});
  add(-279,-261,site(-260,'临淄'),'linyi',{capitalOf:'齐'});
  add(-260,-222,site(-260,'临淄'),'annals');
  add(-750,-250,site(-600,'曲阜'),'lu',{capitalOf:'鲁'});
  seat(-750,-488,'曹','陶','山东菏泽定陶马集一带',115.49,35.03,'cao');
  seat(-750,-589,'宋','睢阳','河南商丘宋国故城',115.60,34.38,'suiyang');
  seat(-575,-477,'宋','睢阳','河南商丘宋国故城',115.60,34.38,'suiyang');
  seat(-585,-405,'晋','新田','山西侯马晋国遗址',111.34,35.61,'xintian');
  seat(-400,-376,'韩','阳翟','河南禹州',113.47,34.16,'yangdi');
  seat(-750,-661,'卫','朝歌','河南鹤壁淇县',114.20,35.61,'weiSeats');
  seat(-629,-404,'卫','帝丘','河南濮阳高城遗址一带',115.08,35.66,'weiSeats');
  // Chen briefly fell to Chu in 598 and again from 534 to 530 BCE.
  for (const [from,to] of [[-750,-599],[-597,-535],[-529,-481]]) {
    add(from,to,site(-260,'陈'),'chen',{capitalOf:'陈'});
  }
  add(-278,-254,site(-260,'陈'),'chuChen',{capitalOf:'楚'});
  // Both the texts and the archaeology place the late Warring States court here.
  add(-350,-279,site(-600,'郢'),'ying',{capitalOf:'楚'});
  add(-403,-317,site(250,'成都'),'ancientShu',{capitalOf:'蜀'});
  add(-260,-227,site(-260,'蓟'),'annals');
  add(-241,-224,{name:'郢（寿春）',modern:'安徽寿县',lon:116.78,lat:32.58,kind:'都城'},'shouchun');
  seat(-228,-223,'代','代','河北蔚县代王城一带',114.70,39.89,'annals','都邑');
  seat(-206,-203,'西楚','彭城','江苏徐州',117.18,34.27,'xiangyu');
  add(-202,-112,site(-195,'番禺'),'nanyue',{kind:'都城',capitalOf:'南越'});
  seat(-202,-201,'西汉','栎阳','陕西西安阎良栎阳城遗址',109.31,34.64,'chanan');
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
  add(316,318,site(-195,'长安'),'xian',{kind:'城邑'});
  add(319,327,site(-195,'长安'),'changanZhao',{capitalOf:'前赵'});
  add(328,350,site(-195,'长安'),'xian',{kind:'城邑'});
  add(351,384,site(360,'长安'),'xian');
  add(417,420,site(-195,'长安'),'xian',{kind:'城邑'});
  add(196,219,site(200,'许'),'xu');
  add(220,220,site(200,'许'),'xu',{kind:'城邑'});
  add(221,420,site(200,'许'),'xu',{name:'许昌',kind:'城邑'});
  add(220,310,site(250,'洛阳'),'luoyang');
  add(311,420,site(250,'洛阳'),'luoyang',{kind:'城邑'});
  add(25,35,site(250,'成都'),'gongsun',{capitalOf:'成家'});
  add(37,194,site(250,'成都'),'chengdu',{kind:'城邑'});
  add(195,213,site(250,'成都'),'liuzhang',{kind:'治所',capitalOf:'刘璋'});
  add(214,220,site(250,'成都'),'liubei',{kind:'治所',capitalOf:'刘备'});
  seat(191,207,'刘表','襄阳','湖北襄阳',112.14,32.02,'warlords','治所');
  add(191,201,site(200,'邺'),'warlords',{kind:'治所',capitalOf:'袁绍'});
  add(202,203,site(200,'邺'),'warlords',{kind:'治所',capitalOf:'袁尚'});
  seat(194,196,'袁术','寿春','安徽寿县',116.78,32.57,'warlords','治所');
  seat(197,198,'袁术','寿春','安徽寿县',116.78,32.57,'warlords');
  seat(192,214,'张鲁','南郑','陕西汉中汉台一带',107.03,33.07,'governors','治所');
  seat(191,236,'辽东公孙氏','襄平','辽宁辽阳老城',123.18,41.27,'governors','治所');
  seat(237,237,'燕（公孙渊）','襄平','辽宁辽阳老城',123.18,41.27,'governors');
  seat(209,243,'高句丽','丸都山城','吉林集安丸都山城遗址',126.16,41.15,'wandu');
  add(221,262,site(250,'成都'),'shu');
  add(263,303,site(250,'成都'),'chengdu',{kind:'城邑'});
  add(257,257,{name:'寿春',modern:'安徽寿县',lon:116.78,lat:32.57,kind:'诸葛诞据城'},'shouchun257');
  add(304,346,site(250,'成都'),'chengdu');
  add(347,420,site(250,'成都'),'chengdu',{kind:'城邑'});
  const nanjing = site(250,'建业');
  seat(200,207,'孙权','吴','江苏苏州',120.62,31.31,'wuSeats','治所');
  seat(209,210,'孙权','京口','江苏镇江',119.45,32.21,'wuSeats','治所');
  add(211,211,nanjing,'wu',{name:'秣陵',kind:'治所',capitalOf:'孙权'});
  add(212,220,nanjing,'wu',{kind:'治所',capitalOf:'孙权'});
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
  seat(319,334,'后赵','襄国','河北邢台',114.50,37.07,'yeSeats');
  add(335,349,site(200,'邺'),'yeSeats',{kind:'都城',capitalOf:'后赵'});
  add(350,351,site(200,'邺'),'yeSeats',{kind:'都城',capitalOf:'冉魏'});
  add(342,349,site(419,'龙城'),'longcheng',{capitalOf:'前燕'});
  seat(352,356,'前燕','蓟','北京西城区广安门一带',116.35,39.88,'longcheng');
  add(357,369,site(200,'邺'),'longcheng',{kind:'都城',capitalOf:'前燕'});
  add(317,375,site(419,'姑臧'),'frontLiang',{capitalOf:'前凉'});
  seat(401,411,'北凉','张掖','甘肃张掖',100.45,38.93,'frontLiang');
  seat(400,404,'西凉','敦煌','甘肃敦煌一带',94.66,40.14,'westLiang');
  add(405,419,site(419,'酒泉'),'westLiang',{capitalOf:'西凉'});
  window.ATLAS_DATED_PLACES = records;
})();
