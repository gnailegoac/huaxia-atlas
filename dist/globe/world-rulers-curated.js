(() => {
  'use strict';
  const records = [];
  function tenure(polity, from, to, name, kind, reference, scope) {
    const [source, sourceUrl] = reference;
    records.push({polity, from, to, name, kind, source, sourceUrl, ...(scope ? {scope} : {})});
  }
  // A succession list records the first year-end for each sovereign. Separate
  // lists leave interregna empty; simultaneous thrones get separate records.
  function succession(polity, kind, reference, lastYear, entries, scope) {
    entries.forEach(([from, name], i) => {
      const to = i + 1 < entries.length ? entries[i + 1][0] - 1 : lastYear;
      tenure(polity, from, to, name, kind, reference, scope);
    });
  }
  const met = (title, id) => ['大都会艺术博物馆 · '+title, 'https://www.metmuseum.org/toah/hd/'+id+'/hd_'+id+'.htm'];
  const rome = met('罗马皇帝表', 'roru');
  const byzantium = met('拜占庭皇帝表', 'byru');
  const islam = met('伊斯兰世界君主表', 'isru');
  const india = met('南亚苏丹与莫卧儿君主表', 'ssar');
  const roman = 'Roman Empire';
  tenure('Palmyrene Empire',267,271,'瓦巴拉图斯','君主',
    ['大都会艺术博物馆 · 帕尔米拉的王位继承与摄政',
     'https://resources.metmuseum.org/resources/metpublications/pdf/The_World_between_Empires_Art_and_Identity_in_the_Ancient_Middle_East.pdf#page=279']);
  succession(roman,'皇帝',rome,283,[
    [-27,'奥古斯都'],[14,'提比略'],[37,'卡利古拉'],[41,'克劳狄'],[54,'尼禄'],[68,'加尔巴'],
    [69,'韦斯帕芗'],[79,'提图斯'],[81,'图密善'],[96,'涅尔瓦'],[98,'图拉真'],[117,'哈德良'],
    [138,'安敦尼·庇护'],[161,'马可·奥勒留'],[180,'康茂德'],[193,'塞普蒂米乌斯·塞维鲁'],
    [211,'卡拉卡拉'],[217,'马克里努斯'],[218,'埃拉伽巴路斯'],[222,'亚历山大·塞维鲁'],
    [235,'马克西米努斯'],[238,'戈尔迪安三世'],[244,'阿拉伯人菲利普'],[249,'德基乌斯'],
    [251,'特雷波尼安努斯·加卢斯'],[253,'加里恩努斯'],[268,'克劳狄二世'],[270,'奥勒良'],
    [275,'塔西佗'],[276,'普罗布斯'],[282,'卡鲁斯'],[283,'卡里努斯'],
  ]);
  tenure(roman,161,168,'卢基乌斯·维鲁斯','共治皇帝',rome);
  tenure(roman,177,179,'康茂德','共治皇帝',rome);
  const severans=['Livius · 塞维鲁家族在位称号与纪年','https://www.livius.org/articles/misc/list-of-roman-emperors/list-of-roman-emperors-2/'];
  tenure(roman,198,210,'卡拉卡拉','共治皇帝',severans);
  tenure(roman,209,210,'盖塔','共治皇帝',severans);
  const soldiers=['Livius · 三世纪罗马皇帝纪年','https://www.livius.org/articles/misc/list-of-roman-emperors/list-of-roman-emperors-3/'];
  tenure(roman,247,248,'菲利普二世','共治皇帝',soldiers);
  tenure(roman,251,252,'沃卢西安努斯','共治皇帝',rome);
  tenure(roman,253,259,'瓦勒良','共治皇帝',rome);
  tenure(roman,283,283,'努梅里安','共治皇帝',rome);
  tenure(roman,284,284,'卡里努斯','皇帝',rome,'西部');
  tenure(roman,284,304,'戴克里先','皇帝',rome,'四帝共治时主管东部');
  tenure(roman,286,304,'马克西米安','皇帝',['Livius · 马克西米安','https://www.livius.org/articles/person/maximian/'],'西部');
  succession(roman,'皇帝',rome,363,[[324,'君士坦丁一世'],[337,'君士坦提乌斯二世'],[361,'尤利安'],[363,'约维安']]);
  tenure(roman,337,339,'君士坦丁二世','共治皇帝',rome);
  tenure(roman,337,349,'君士坦斯一世','共治皇帝',rome);
  tenure(roman,364,374,'瓦伦提尼安一世','皇帝',rome,'西部');
  tenure(roman,364,377,'瓦伦斯','皇帝',rome,'东部');
  const lateRome=['Livius · 晚期罗马皇帝的即位与称号','https://www.livius.org/articles/misc/list-of-roman-emperors/list-of-roman-emperors-4/'];
  tenure(roman,367,382,'格拉提安','皇帝',lateRome,'西部');
  tenure(roman,375,391,'瓦伦提尼安二世','皇帝',lateRome,'西部');
  tenure(roman,392,393,'欧根尼乌斯','皇帝',lateRome,'西部；东部宫廷未承认其帝号');
  tenure(roman,379,394,'狄奥多西一世','皇帝',rome,'先治东部，394 年统一东西两部');
  tenure(roman,383,394,'阿卡狄乌斯','共治皇帝',lateRome);
  tenure(roman,393,394,'霍诺留','共治皇帝',lateRome);
  tenure(roman,383,387,'马格努斯·马克西穆斯','皇帝',lateRome,'在帝国西部与瓦伦提尼安二世并立');
  const western = 'Western Roman Empire';
  tenure(western,395,422,'霍诺留','皇帝',rome);
  tenure(western,423,424,'约翰内斯','皇帝',rome,'在意大利称帝，未获东部宫廷承认');
  succession(western,'皇帝',rome,455,[[425,'瓦伦提尼安三世'],[455,'阿维图斯']]);
  succession(western,'皇帝',rome,464,[[457,'马约里安'],[461,'利比乌斯·塞维鲁']]);
  tenure(western,467,471,'安特米乌斯','皇帝',rome);
  succession(western,'皇帝',rome,475,[[473,'格利凯里乌斯'],[474,'尤利乌斯·尼波斯'],[475,'罗慕路斯·奥古斯都鲁斯']],'意大利宫廷');
  const east='Eastern Roman Empire', byz='Byzantine Empire';
  succession(east,'首席皇帝',byzantium,632,[
    [395,'阿卡狄乌斯'],[408,'狄奥多西二世'],[450,'马尔基安'],[457,'利奥一世'],[474,'芝诺'],
    [475,'巴西利斯库斯'],[476,'芝诺'],[491,'阿纳斯塔修斯一世'],[518,'查士丁一世'],
    [527,'查士丁尼一世'],[565,'查士丁二世'],[578,'提比略二世'],[582,'莫里斯'],
    [602,'福卡斯'],[610,'希拉克略'],
  ]);
  succession(byz,'首席皇帝',byzantium,741,[
    [633,'希拉克略'],[641,'君士坦斯二世'],[668,'君士坦丁四世'],[685,'查士丁尼二世'],
    [695,'利昂提奥斯'],[698,'提比略三世'],[705,'查士丁尼二世'],[711,'腓利皮科斯'],
    [713,'阿纳斯塔修斯二世'],[715,'狄奥多西三世'],[717,'利奥三世'],[741,'君士坦丁五世'],
  ]);
  succession(byz,'首席皇帝',byzantium,943,[
    [743,'君士坦丁五世'],[775,'利奥四世'],[780,'君士坦丁六世'],[797,'伊琳娜'],
    [802,'尼基弗鲁斯一世'],[811,'米海尔一世'],[813,'利奥五世'],[820,'米海尔二世'],
    [829,'狄奥菲卢斯'],[842,'米海尔三世'],[867,'巴西尔一世'],[886,'利奥六世'],
    [912,'亚历山大'],[913,'君士坦丁七世'],[920,'罗曼努斯一世'],
  ]);
  succession(byz,'首席皇帝',byzantium,1066,[
    [945,'君士坦丁七世'],[959,'罗曼努斯二世'],[963,'尼基弗鲁斯二世'],[969,'约翰一世'],
    [976,'巴西尔二世'],[1025,'君士坦丁八世'],[1028,'罗曼努斯三世'],[1034,'米海尔四世'],
    [1041,'米海尔五世'],[1042,'君士坦丁九世'],[1055,'狄奥多拉'],[1056,'米海尔六世'],
    [1057,'伊萨克一世'],[1059,'君士坦丁十世'],
  ]);
  succession(byz,'首席皇帝',byzantium,1202,[
    [1068,'罗曼努斯四世'],[1071,'米海尔七世'],[1078,'尼基弗鲁斯三世'],[1081,'阿莱克修斯一世'],
    [1118,'约翰二世'],[1143,'曼努埃尔一世'],[1180,'阿莱克修斯二世'],[1183,'安德洛尼卡一世'],
    [1185,'伊萨克二世'],[1195,'阿莱克修斯三世'],
  ]);
  tenure(byz,1203,1203,'伊萨克二世','共治皇帝',byzantium);
  tenure(byz,1203,1203,'阿莱克修斯四世','共治皇帝',byzantium);
  succession('Nicaean Empire','首席皇帝',byzantium,1260,[[1208,'狄奥多尔一世'],[1222,'约翰三世'],[1254,'狄奥多尔二世'],[1258,'约翰四世'],[1259,'米海尔八世']]);
  succession(byz,'首席皇帝',byzantium,1447,[
    [1261,'米海尔八世'],[1282,'安德洛尼卡二世'],[1328,'安德洛尼卡三世'],[1341,'约翰五世'],
    [1347,'约翰六世'],[1354,'约翰五世'],[1376,'安德洛尼卡四世'],[1379,'约翰五世'],
    [1391,'曼努埃尔二世'],[1425,'约翰八世'],
  ]);
  tenure(byz,1449,1452,'君士坦丁十一世','皇帝',byzantium);

  const merovingians=['《拉鲁斯百科全书》· 墨洛温王朝','https://www.larousse.fr/encyclopedie/groupe-personnage/M%C3%A9rovingiens/132855'];
  const carolingians=['《拉鲁斯百科全书》· 加洛林王朝','https://www.larousse.fr/encyclopedie/groupe-personnage/Carolingiens/111832'];
  const franks='Kingdom of the Franks';
  tenure(franks,482,510,'克洛维一世','国王',merovingians,'始于萨利安法兰克王权，随后逐步扩张');
  for(const [from,to,name,scope] of [
    [511,533,'提乌德里克一世','兰斯分国'],[534,547,'提乌德贝尔特一世','兰斯分国'],
    [548,554,'提乌德巴尔德','兰斯分国'],[511,523,'克洛多米尔','奥尔良分国'],
    [511,557,'希尔德贝尔特一世','巴黎分国'],[511,557,'克洛塔尔一世','苏瓦松分国'],
    [558,560,'克洛塔尔一世','诸分国重新统一'],[561,566,'沙里贝尔特一世','巴黎分国'],
    [561,574,'西吉贝尔特一世','奥斯特拉西亚'],[561,583,'希尔佩里克一世','苏瓦松及后来的纽斯特里亚'],
    [561,591,'贡特拉姆','勃艮第'],[575,591,'希尔德贝尔特二世','奥斯特拉西亚'],
    [592,594,'希尔德贝尔特二世','奥斯特拉西亚和勃艮第'],
    [596,611,'提乌德贝尔特二世','奥斯特拉西亚'],[596,611,'提乌德里克二世','勃艮第'],
    [612,612,'提乌德里克二世','勃艮第和奥斯特拉西亚'],
    [584,612,'克洛塔尔二世','纽斯特里亚'],[613,628,'克洛塔尔二世','法兰克诸国的最高王权'],
    [624,628,'达戈贝尔特一世','奥斯特拉西亚分国'],
  ]) tenure(franks,from,to,name,'国王',merovingians,scope);
  const dagobert=['《法国史辞典》· 达戈贝尔特一世','https://www.larousse.fr/archives/histoire_de_france/page/335'];
  tenure(franks,629,638,'达戈贝尔特一世','国王',dagobert,'王廷驻巴黎；诸分国各有王权');
  tenure(franks,629,631,'沙里贝尔特二世','国王',dagobert,'阿基坦分国');
  const metz=['格罗宁根大学 · 《弗雷德加编年史》与奥斯特拉西亚的王位','https://pure.rug.nl/ws/portalfiles/portal/12512850/Complete_dissertation.pdf#page=171'];
  tenure(franks,633,633,'西吉贝尔特三世','分国国王',metz,'奥斯特拉西亚；受封年份有 633、634 两说');
  tenure(franks,634,655,'西吉贝尔特三世','分国国王',metz,'奥斯特拉西亚');
  tenure(franks,639,656,'克洛维二世','分国国王',merovingians,'纽斯特里亚和勃艮第');
  tenure(franks,751,767,'丕平三世','国王',carolingians);
  tenure(franks,768,770,'查理曼','国王',carolingians,'与其弟卡洛曼分领王国');
  tenure(franks,768,770,'卡洛曼一世','国王',carolingians,'与其兄查理曼分领王国');
  tenure(franks,771,799,'查理曼','国王',carolingians);
  tenure(franks,800,813,'查理曼','皇帝',carolingians);
  const louis=['剑桥大学出版社 · 虔诚者路易的罢黜与复位','https://assets.cambridge.org/97811088/40774/excerpt/9781108840774_excerpt.pdf#page=8'];
  tenure(franks,814,832,'路易一世（虔诚者）','皇帝',carolingians);
  tenure(franks,833,833,'洛泰尔一世','皇帝',louis,'父亲路易一世被罢黜');
  tenure(franks,834,839,'路易一世（虔诚者）','皇帝',louis,'834 年复位');
  const capet=['《拉鲁斯百科全书》· 卡佩王朝','https://www.larousse.fr/encyclopedie/groupe-personnage/Cap%C3%A9tiens/111617'];
  const valois=['《拉鲁斯百科全书》· 瓦卢瓦王朝','https://www.larousse.fr/encyclopedie/groupe-personnage/Valois/148152'];
  const france='Kingdom of France';
  succession(france,'国王',capet,1327,[
    [987,'于格·卡佩'],[996,'罗贝尔二世'],[1031,'亨利一世'],[1060,'腓力一世'],
    [1108,'路易六世'],[1137,'路易七世'],[1180,'腓力二世'],[1223,'路易八世'],
    [1226,'路易九世'],[1270,'腓力三世'],[1285,'腓力四世'],[1314,'路易十世'],
    [1316,'腓力五世'],[1322,'查理四世'],
  ]);
  succession(france,'国王',valois,1588,[
    [1328,'腓力六世'],[1350,'让二世'],[1364,'查理五世'],[1380,'查理六世'],
    [1422,'查理七世'],[1461,'路易十一'],[1483,'查理八世'],[1498,'路易十二'],
    [1515,'弗朗索瓦一世'],[1547,'亨利二世'],[1559,'弗朗索瓦二世'],[1560,'查理九世'],[1574,'亨利三世'],
  ]);
  const bourbon=['《拉鲁斯大百科全书》· 波旁王朝','https://www.larousse.fr/archives/grande-encyclopedie/page/2066'];
  succession(france,'国王',bourbon,1644,[[1589,'亨利四世'],[1610,'路易十三'],[1643,'路易十四']]);
  const britain=['英国王室 · 1066 年以来的历代君主','https://www.royal.uk/kings-and-queens-1066'];
  const normans=[[1066,'威廉一世'],[1087,'威廉二世'],[1100,'亨利一世'],[1135,'斯蒂芬'],[1154,'亨利二世']];
  succession('Norman England','国王',britain,1188,normans);
  succession('Kingdom of England','国王',britain,1644,[
    ...normans,[1189,'理查一世'],[1199,'约翰'],[1216,'亨利三世'],[1272,'爱德华一世'],
    [1307,'爱德华二世'],[1327,'爱德华三世'],[1377,'理查二世'],[1399,'亨利四世'],
    [1413,'亨利五世'],[1422,'亨利六世'],[1461,'爱德华四世'],[1470,'亨利六世'],[1471,'爱德华四世'],
    [1483,'理查三世'],[1485,'亨利七世'],[1509,'亨利八世'],[1547,'爱德华六世'],
    [1553,'玛丽一世'],[1558,'伊丽莎白一世'],[1603,'詹姆斯一世'],[1625,'查理一世'],
  ]);
  tenure('Kingdom of England',1554,1557,'腓力','共治国王',
    ['英国王室 · 玛丽一世与腓力','https://www.royal.uk/mary-i'],'与玛丽一世共治英格兰');
  const persian=['《伊朗百科全书》· 伊朗历史年表','https://www.iranicaonline.org/articles/chronology-of-iranian-history-part-1/'];
  const achaemenids=['Livius · 阿契美尼德王朝君主纪年','https://www.livius.org/articles/dynasty/achaemenids/achaemenid-kings/'];
  succession('Achaemenid Empire','万王之王',achaemenids,-425,[
    [-550,'居鲁士二世'],[-530,'冈比西斯二世'],[-522,'大流士一世'],[-486,'薛西斯一世'],[-465,'阿尔塔薛西斯一世'],
  ]);
  succession('Achaemenid Empire','万王之王',achaemenids,-331,[
    [-423,'大流士二世'],[-404,'阿尔塔薛西斯二世'],[-358,'阿尔塔薛西斯三世'],
    [-338,'阿尔塞斯'],[-336,'大流士三世'],
  ]);
  succession('Sasanian Empire','万王之王',persian,629,[
    [224,'阿尔达希尔一世'],[241,'沙普尔一世'],[271,'霍尔木兹一世'],[273,'巴赫拉姆一世'],
    [276,'巴赫拉姆二世'],[293,'纳尔塞'],[302,'霍尔木兹二世'],[309,'沙普尔二世'],
    [379,'阿尔达希尔二世'],[383,'沙普尔三世'],[388,'巴赫拉姆四世'],[399,'伊嗣俟一世'],
    [420,'巴赫拉姆五世'],[438,'伊嗣俟二世'],[457,'霍尔木兹三世'],[459,'卑路斯一世'],
    [484,'巴拉什'],[488,'喀瓦德一世'],[496,'扎马斯普'],[499,'喀瓦德一世'],
    [531,'霍斯劳一世'],[579,'霍尔木兹四世'],[590,'巴赫拉姆六世'],[591,'霍斯劳二世'],[628,'阿尔达希尔三世'],
  ]);
  tenure('Sasanian Empire',632,650,'伊嗣俟三世','万王之王',['《伊朗百科全书》· 萨珊王朝史','https://www.iranicaonline.org/articles/sasanian/i-history/']);

  succession('Rashidun Caliphate','哈里发',islam,660,[
    [632,'阿布·伯克尔'],[634,'欧麦尔·本·哈塔卜'],[644,'奥斯曼·本·阿凡'],[656,'阿里·本·阿比·塔利卜'],
  ]);
  succession('Umayyad Caliphate','哈里发',islam,749,[
    [661,'穆阿维叶一世'],[680,'叶齐德一世'],[683,'穆阿维叶二世'],[684,'马尔万一世'],
    [685,'阿卜杜勒·马利克'],[705,'瓦利德一世'],[715,'苏莱曼'],[717,'欧麦尔二世'],
    [720,'叶齐德二世'],[724,'希沙姆'],[743,'瓦利德二世'],[744,'马尔万二世'],
  ],'大马士革倭马亚王朝');
  succession('Abbasid Caliphate','哈里发',islam,1257,[
    [750,'萨法赫'],[754,'曼苏尔'],[775,'马赫迪'],[785,'哈迪'],[786,'哈伦·拉希德'],
    [809,'阿明'],[813,'马蒙'],[833,'穆阿台绥姆'],[842,'瓦西格'],[847,'穆塔瓦基勒'],
    [861,'蒙塔西尔'],[862,'穆斯塔因'],[866,'穆阿台兹'],[869,'穆赫塔迪'],[870,'穆阿台米德'],
    [892,'穆阿台迪德'],[902,'穆克塔菲'],[908,'穆克塔迪尔'],[932,'卡希尔'],[934,'拉迪'],
    [940,'穆塔基'],[944,'穆斯塔克菲'],[946,'穆提'],[974,'塔伊'],[991,'卡迪尔'],
    [1031,'卡伊姆'],[1075,'穆克塔迪'],[1094,'穆斯塔兹希尔'],[1118,'穆斯塔尔希德'],
    [1135,'拉希德'],[1136,'穆克塔菲（穆罕默德）'],[1160,'穆斯坦吉德'],[1170,'穆斯塔迪'],
    [1180,'纳绥尔'],[1225,'扎希尔'],[1226,'穆斯坦绥尔'],[1242,'穆斯塔绥木'],
  ]);
  succession('Fatimid Caliphate','哈里发',islam,1129,[
    [909,'马赫迪·比拉'],[934,'卡伊姆·比阿姆尔拉'],[946,'曼苏尔·比纳斯尔拉'],
    [953,'穆仪兹'],[975,'阿齐兹'],[996,'哈基姆'],[1021,'扎希尔'],[1036,'穆斯坦绥尔'],
    [1094,'穆斯塔利'],[1101,'阿米尔'],
  ]);
  succession('Fatimid Caliphate','哈里发',islam,1170,[
    [1132,'哈菲兹'],[1149,'扎菲尔'],[1154,'法伊兹'],[1160,'阿迪德'],
  ]);
  const ottoman='Ottoman Empire';
  tenure(ottoman,1299,1323,'奥斯曼一世','贝伊',islam);
  tenure(ottoman,1324,1361,'奥尔汗','贝伊',['《土耳其伊斯兰百科全书》· 奥尔汗','https://islamansiklopedisi.org.tr/orhan']);
  tenure(ottoman,1362,1388,'穆拉德一世','苏丹',['《土耳其伊斯兰百科全书》· 穆拉德一世','https://islamansiklopedisi.org.tr/murad-i']);
  tenure(ottoman,1389,1401,'巴耶济德一世','苏丹',islam);
  succession(ottoman,'苏丹',islam,1644,[
    [1413,'穆罕默德一世'],[1421,'穆拉德二世'],[1444,'穆罕默德二世'],[1446,'穆拉德二世'],
    [1451,'穆罕默德二世'],[1481,'巴耶济德二世'],[1512,'塞利姆一世'],[1520,'苏莱曼一世'],
    [1566,'塞利姆二世'],[1574,'穆拉德三世'],[1595,'穆罕默德三世'],[1603,'艾哈迈德一世'],
    [1617,'穆斯塔法一世'],[1618,'奥斯曼二世'],[1622,'穆斯塔法一世'],[1623,'穆拉德四世'],[1640,'易卜拉欣'],
  ]);
  succession('Safavid Dynasty','沙阿',islam,1576,[
    [1501,'伊斯玛仪一世'],[1524,'塔赫玛斯普一世'],[1576,'伊斯玛仪二世'],
  ]);
  succession('Safavid Dynasty','沙阿',islam,1644,[
    [1578,'穆罕默德·胡达班达'],[1587,'阿拔斯一世'],[1629,'萨菲一世'],[1642,'阿拔斯二世'],
  ]);
  succession('Ilkhanate','伊利汗',islam,1334,[
    [1256,'旭烈兀'],[1265,'阿八哈'],[1282,'阿合马·帖古迭儿'],[1284,'阿鲁浑'],[1291,'海合都'],
    [1295,'合赞'],[1304,'完者都'],[1316,'不赛因'],
  ]);
  const mongols=['剑桥大学出版社 · 蒙古帝国年代大事表','https://assets.cambridge.org/97805218/50315/frontmatter/9780521850315_frontmatter.pdf#page=16'];
  tenure('Mongol Empire',1260,1263,'忽必烈','大汗',mongols,'与阿里不哥争位');
  tenure('Mongol Empire',1260,1263,'阿里不哥','大汗',mongols,'与忽必烈争位');
  tenure('Mongol Empire',1264,1293,'忽必烈','大汗',mongols,'1264 年阿里不哥降服');

  const mughals='Mughal Empire';
  succession(mughals,'皇帝',india,1539,[[1526,'巴布尔'],[1530,'胡马雍']]);
  succession(mughals,'皇帝',india,1644,[
    [1555,'胡马雍'],[1556,'阿克巴'],[1605,'贾汉吉尔'],[1627,'达瓦尔·巴赫什'],[1628,'沙贾汗'],
  ]);
  succession('Mamluk Dynasty','苏丹',india,1289,[
    [1206,'库特布·丁·艾伯克'],[1210,'阿拉姆沙'],[1211,'伊勒图特米什'],
    [1236,'拉齐娅'],[1240,'巴赫拉姆沙'],[1242,'马苏德沙'],[1246,'纳绥尔丁·马哈茂德'],
    [1266,'吉亚斯丁·巴尔班'],[1287,'凯库巴德'],
  ]);
  succession('Khalji Dynasty','苏丹',india,1319,[
    [1290,'贾拉勒丁·菲鲁兹'],[1296,'阿拉丁·卡尔吉'],[1316,'库特布丁·穆巴拉克沙'],
  ]);
  succession('Tughlaq Dynasty','苏丹',india,1386,[
    [1320,'吉亚斯丁·图格鲁克'],[1325,'穆罕默德·本·图格鲁克'],[1351,'菲鲁兹沙·图格鲁克'],
  ]);
  succession('Sayyid Dynasty','德里统治者',['联合国教科文组织 · 《中亚文明史》德里苏丹国卷','https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_IVa%20silk%20road_the%20delhi%20sultanate.pdf#page=21'],1450,[
    [1414,'希兹尔汗'],[1421,'穆巴拉克沙'],[1434,'穆罕默德沙'],[1445,'阿拉姆沙'],
  ]);
  succession('Lodi Dynasty','苏丹',india,1525,[[1451,'巴赫卢尔·洛迪'],[1489,'锡坎德尔·洛迪'],[1517,'易卜拉欣·洛迪']]);
  succession('Sur Empire','苏丹',india,1553,[[1540,'舍尔沙·苏里'],[1545,'伊斯兰沙·苏里']]);
  succession('Bijapur Sultanate','苏丹',india,1644,[
    [1490,'优素福·阿迪勒沙'],[1510,'伊斯玛仪·阿迪勒沙'],[1534,'马卢·阿迪勒沙'],[1535,'易卜拉欣·阿迪勒沙一世'],
    [1558,'阿里·阿迪勒沙一世'],[1580,'易卜拉欣·阿迪勒沙二世'],[1627,'穆罕默德·阿迪勒沙'],
  ]);

  const aztecs=['加州大学圣迭戈分校 · 中部美洲纪年与三种王表','https://pages.ucsd.edu/~dkjordan/arch/mexchron'];
  succession('Aztec Triple Alliance','特拉托阿尼',aztecs,1520,[
    [1428,'伊兹科阿特尔'],[1440,'蒙特祖马一世'],[1468,'阿沙亚卡特尔'],[1481,'蒂索克'],
    [1486,'阿维索特尔'],[1502,'蒙特祖马二世'],[1520,'夸乌特莫克'],
  ],'特诺奇蒂特兰城邦王位；采用戴维斯年表');
  const inca=['《Radiocarbon》· 印加帝国扩张与传统王表的年代','https://www.cambridge.org/core/services/aop-cambridge-core/content/view/BE21E3B64D3897E953DCF457D8FC56E4/S0033822200046944a.pdf/reconceiving_the_chronology_of_inca_imperial_expansion.pdf#page=2'];
  succession('Inca Empire','萨帕·印卡',inca,1524,[
    [1438,'帕查库特克'],[1471,'图帕克·印卡·尤潘基'],[1493,'瓦伊纳·卡帕克'],
  ],'沿用罗氏传统王表，具体公元年代有争议');
  const mali=['美国国家地理学会 · 马里曼萨穆萨','https://education.nationalgeographic.org/resource/mansa-musa-musa-i-mali/'];
  tenure('Mali Empire',1312,1336,'穆萨一世','曼萨',mali,'任期采用传统约年；1324 年赴麦加朝觐');
  const songhai=['大都会艺术博物馆 · 桑海帝国年表','https://www.metmuseum.org/toah/ht/08/afu.html'];
  tenure('Songhai Empire',1464,1491,'逊尼·阿里','逊尼',songhai);
  tenure('Songhai Empire',1493,1527,'阿斯基亚·穆罕默德一世','阿斯基亚',songhai);
  const ethiopia=['普林斯顿大学 · 埃塞俄比亚君王与手稿研究','https://pemm.princeton.edu/am-et/research/research-and-lessons/28'];
  tenure('Ethiopian Empire',1382,1412,'达维特一世','皇帝',ethiopia);
  tenure('Ethiopian Empire',1434,1467,'扎拉·雅各布','皇帝',ethiopia);
  tenure('Ethiopian Empire',1508,1539,'莱布纳·登格尔','皇帝',ethiopia);
  tenure('Ethiopian Empire',1563,1596,'萨尔萨·登格尔','皇帝',ethiopia);
  const kongo=['《刚果通史》· 兰德尔斯与巴齐卡马王表对照','https://bokundoli.org/doc/liste-des-souverains-du-kongo-jusqua-la-fin-du-xviie-siecle/'];
  tenure('Kingdom of Kongo',1491,1505,'恩津加·恩库武（若昂一世）','刚果王',kongo,'1491 年受洗，取教名若昂');
  succession('Kingdom of Kongo','刚果王',kongo,1630,[
    [1506,'姆文巴·恩津加（阿方索一世）'],[1543,'佩德罗一世'],[1544,'弗朗西斯科一世'],
    [1545,'迪奥戈一世'],[1561,'贝尔纳多一世'],[1567,'恩里克一世'],[1568,'阿尔瓦罗一世'],
    [1587,'阿尔瓦罗二世'],[1614,'贝尔纳多二世'],[1615,'阿尔瓦罗三世'],[1622,'佩德罗二世'],
    [1624,'加西亚一世'],[1626,'安布罗西奥一世'],
  ],'取兰德尔斯王表，部分继位年份有异说');
  succession('Kingdom of Kongo','刚果王',kongo,1644,[
    [1632,'阿尔瓦罗四世'],[1636,'阿尔瓦罗六世'],[1641,'加西亚二世'],
  ],'取兰德尔斯王表，部分继位年份有异说');
  const scotland=['英国王室 · 苏格兰历代君主与在位年份','https://www.royal.uk/sites/default/files/media/bruce_family_tree.pdf'];
  tenure('Kingdom of Scotland',1292,1295,'约翰·巴利奥尔','国王',scotland);
  succession('Kingdom of Scotland','国王',scotland,1644,[
    [1306,'罗伯特一世（布鲁斯）'],[1329,'大卫二世'],[1371,'罗伯特二世'],[1390,'罗伯特三世'],
    [1406,'詹姆斯一世'],[1437,'詹姆斯二世'],[1460,'詹姆斯三世'],[1488,'詹姆斯四世'],
    [1513,'詹姆斯五世'],[1542,'玛丽·斯图亚特'],[1567,'詹姆斯六世'],[1625,'查理一世'],
  ]);
  const shuri=['首里城公园 · 第二尚氏王统即位年表','https://oki-park.jp/shurijo/events/detail/10644'];
  for(const [from,to,name] of [
    [1470,1475,'尚圆'],[1477,1525,'尚真'],[1527,1554,'尚清'],[1556,1571,'尚元'],
    [1573,1587,'尚永'],[1589,1619,'尚宁'],[1621,1639,'尚丰'],[1641,1644,'尚贤'],
  ]) tenure('Ryukyu Kingdom',from,to,name,'国王',shuri);

  const hispania=['西班牙王室典藏美术馆 · 君主与在位年表','https://www.galeriadelascoleccionesreales.es/en/during-your-visit/monarchs'];
  const juana=['西班牙国家档案门户 · 胡安娜一世','https://pares.mcu.es/ParesBusquedas20/catalogo/autoridad/46503/imprimir'];
  tenure('Crown of Castile',1474,1503,'伊莎贝拉一世','女王',hispania);
  tenure('Crown of Castile',1475,1503,'费尔南多五世','共治国王',['西班牙皇家历史学院 · 天主教双王','https://www.rah.es/reyes-catolicos/'],'与伊莎贝拉一世共治卡斯蒂利亚');
  tenure('Crown of Castile',1504,1515,'胡安娜一世','女王',juana,'1506 年起王权由他人代行');
  tenure('Crown of Aragon',1479,1515,'费尔南多二世','国王',hispania);
  for(const polity of ['Kingdom of Spain','Spanish Empire']){
    tenure(polity,1516,1554,'胡安娜一世','女王',juana,'保有卡斯蒂利亚和阿拉贡王位，由其子卡洛斯执政');
    succession(polity,'国王',hispania,1644,[[1516,'卡洛斯一世'],[1556,'费利佩二世'],[1598,'费利佩三世'],[1621,'费利佩四世']]);
  }
  const portugal=['里斯本新大学藏《葡萄牙议会统计与传记》· 历代国王','https://www.fd.unl.pt/Anexos/Investigacao/2067.pdf#page=12'];
  succession('Kingdom of Portugal','国王',portugal,1244,[
    [1143,'阿方索一世'],[1185,'桑乔一世'],[1211,'阿方索二世'],[1223,'桑乔二世'],
  ]);
  succession('Kingdom of Portugal','国王',portugal,1382,[
    [1248,'阿方索三世'],[1279,'迪尼什一世'],[1325,'阿方索四世'],[1357,'佩德罗一世'],[1367,'费尔南多一世'],
  ]);
  const avis=[
    [1385,'若昂一世'],[1433,'杜阿尔特一世'],[1438,'阿方索五世'],[1481,'若昂二世'],[1495,'曼努埃尔一世'],
    [1521,'若昂三世'],[1557,'塞巴斯蒂昂一世'],[1578,'恩里克一世'],[1580,'菲利佩一世'],
    [1598,'菲利佩二世'],[1621,'菲利佩三世'],[1640,'若昂四世'],
  ];
  succession('Kingdom of Portugal','国王',portugal,1644,avis);
  succession('Portuguese Empire','国王',portugal,1644,[[1415,'若昂一世'],...avis.slice(1)] ,'葡萄牙海外领地所奉的王位');
  for(const [from,to,name,scope] of [
    [1580,1597,'费利佩二世','兼葡萄牙国王菲利佩一世'],[1598,1620,'费利佩三世','兼葡萄牙国王菲利佩二世'],
    [1621,1639,'费利佩四世','兼葡萄牙国王菲利佩三世'],
  ]) tenure('Iberian Union',from,to,name,'西班牙国王',portugal,scope);

  const lanka='Anurādhapura';
  const earlyLanka=['M. Dwivedi · 早期南亚史的文献与考古证据','https://cdn.angkordatabase.asia/libs/docs/publications/early-historic-south-asia-geography-climate-and-the-human-landscape/2020_Evidence_for_Early_South_Asia_Indic.pdf#page=13'];
  for(const [from,to,name] of [
    [-250,-211,'天爱帝须'],[-207,-198,'郁帝耶'],[-161,-138,'杜图伽摩尼'],
  ]) tenure(lanka,from,to,name,'国王',earlyLanka,'古代纪年有异说，按德维韦迪所列约年展示');
  const lankaTables=['P. Narangoda · 斯里兰卡王朝年代研究附表','https://ir.uwest.edu/files/original/7bc27f6593de1fd38e4765eb2f815a3bb28be265.pdf#page=449'];
  // These are conservative intersections, not proposed accession dates. Compare
  // Narangoda, appendix I, with Codrington, A Short History of Ceylon, table:
  // https://books.lakdiva.org.lk/codrington/sovereigns.html
  for(const [from,to,name] of [
    [412,430,'摩诃那摩'],[463,476,'达都塞那'],[479,494,'迦叶波一世'],
    [497,511,'目犍连一世'],[515,519,'鸠摩罗·达都塞那'],[526,534,'尸罗迦罗'],
    [540,554,'目犍连二世'],[575,597,'阿伽菩提一世'],[673,673,'阿伽菩提四世'],
    [691,710,'摩那跋摩'],[741,765,'阿伽菩提六世'],[787,791,'摩哂陀二世'],
    [846,850,'塞那一世'],[866,884,'塞那二世'],[912,912,'迦叶波四世'],
  ]) tenure(lanka,from,to,name,'国王',lankaTables,'多种王表相合的在位时段，继位公历年份有异说');
  tenure(lanka,1001,1015,'摩哂陀五世','国王',['凯拉尼亚大学《考古学》· 阿努拉德普勒王国的终结','https://journals.kln.ac.lk/archaeologia/media/attachments/2022/02/14/archaeologia_2021-des_print_online1_compressed1.pdf#page=45'],'南避鲁诃纳后维持王位，北部已为朱罗控制');

  const cham='Chámpa';
  const chamSource=(page)=>['法国远东学院《占城王表》· 碑铭与史籍纪年','https://www.persee.fr/doc/befeo_0336-1519_1915_num_15_1_5479'+(page===181?'':'?pageId=T2_'+page)];
  // Use the intervening year-ends where the same sovereign is attested on
  // either side. The evidence does not extend back to a predecessor's last date.
  for(const [page,from,to,name,area] of [
    [181,539,540,'律陀罗跋摩','林邑'],[181,595,627,'商菩跋摩','林邑'],
    [181,630,630,'坎达尔帕达摩','林邑'],[181,640,644,'普拉巴萨达摩','林邑'],
    [181,657,678,'普拉迦舍达摩','美山'],[181,713,730,'毗迦兰多跋摩','美山'],
    [181,774,783,'萨蒂亚跋摩','南部王廷'],[181,799,800,'因陀罗跋摩','南部王廷'],
    [181,813,816,'诃梨跋摩','南部王廷'],[181,829,853,'毗迦兰多跋摩','南部王廷'],
    [182,875,888,'因陀罗跋摩二世','因陀罗补罗王廷'],[182,898,902,'阇耶僧诃跋摩','因陀罗补罗王廷'],
    [182,916,957,'因陀罗跋摩三世','因陀罗补罗王廷'],[182,960,964,'阇耶因陀罗跋摩','因陀罗补罗王廷'],
    [182,1061,1068,'律陀罗跋摩三世','占城王廷'],[182,1081,1083,'波罗摩菩提萨埵','占城王廷'],
    [182,1139,1142,'阇耶因陀罗跋摩三世','占城王廷'],[182,1147,1159,'阇耶诃梨跋摩','起于宾童龙，其后入主毗阇耶'],
    [182,1167,1169,'阇耶因陀罗跋摩（格拉摩补罗）','占城王廷'],
    [182,1190,1191,'苏利耶跋摩（毗迪耶难陀那）','南部分国、宾童龙'],
    [183,1192,1202,'苏利耶跋摩（毗迪耶难陀那）','兼有毗阇耶与宾童龙'],
    [183,1220,1233,'阇耶波罗密首罗跋摩','毗阇耶王廷'],
    [183,1292,1306,'阇耶僧诃跋摩三世（制旻）','毗阇耶王廷'],
  ]) tenure(cham,from,to,name,'国王',chamSource(page),area+'，取碑铭或史籍可考的在位时段');
  const lateCham=['贝尔法斯特女王大学 · 占族文化与历史','https://reparations.qub.ac.uk/assets/uploads/Cham-Culture_Book_LV06.pdf#page=13'];
  tenure(cham,1360,1389,'制蓬峩','国王',lateCham,'毗阇耶王廷，约于 1360 年即位');
  tenure(cham,1627,1644,'波罗美','国王',lateCham,'南部宾童龙王国');

  window.CURATED_WORLD_RULERS=records;
})();
