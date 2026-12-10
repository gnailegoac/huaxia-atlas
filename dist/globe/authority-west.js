(() => {
  'use strict';
  const records = [];
  function add(polity, source, sourceUrl, terms) {
    for (const [from,to,name,role,scope,throneNote] of terms) {
      records.push({area:'world', polity, from, to, name, role, scope, source, sourceUrl,
        ...(throneNote ? {throneStatus:'vacant',throneNote} : {})});
    }
  }

  const west = 'Western Roman Empire';
  const avitus = '阿维图斯于十月被废，当年年末西部无在位皇帝';
  add(west,'布赖恩·克罗克《公元476年》· 西部帝位与军权交接',
    'https://publications.dainst.org/journals/chiron/article/download/1273/5622#page=5',[
      [456,456,'李吉梅尔','将领','与马约里安共同推翻阿维图斯，在意大利掌握军权',avitus],
      [456,456,'马约里安','将领','与李吉梅尔共同掌兵，次年获拥立为西部皇帝',avitus],
      [465,466,'李吉梅尔','军队统帅','掌握意大利军政，东部皇帝继续在位','塞维鲁死后，西部帝位空缺至467年安特米乌斯即位'],
    ]);
  add(west,'布赖恩·克罗克《公元476年》· 西罗马末年的帝位继承',
    'https://publications.dainst.org/journals/chiron/article/download/1273/5622#page=6',[
      [472,472,'冈多巴德','军政首领','承接其舅李吉梅尔在意大利的军权，次年拥立格利凯里乌斯','奥利布里乌斯死后，当年年末西部无在位皇帝'],
      [475,475,'奥雷斯特斯','军队统帅','驱逐尼波斯后在意大利立其子罗慕路斯为帝，掌握军权'],
    ]);
  add(west,'J. B. 伯里《晚期罗马帝国史》· 李吉梅尔在意大利的统治',
    'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/BURLAT/10*.html',[
      [461,464,'李吉梅尔','军队统帅','拥立塞维鲁，掌握意大利军政，高卢部分将领拒绝承认其所立皇帝'],
    ]);
  add(west,'牛津大学出版社 · 斯提利科的执政',
    'https://academic.oup.com/book/4691/chapter/146891250',[
      [395,407,'斯提利科','军队统帅','掌西部军政，以霍诺留的监护人自居'],
    ]);
  add(west,'《罗马帝王传记辞典》· 加拉·普拉西迪娅',
    'https://www.roman-emperors.sites.luc.edu/galla.htm',[
      [425,436,'加拉·普拉西迪娅','皇太后','瓦伦提尼安三世年幼时主持西部朝政，诸将另掌兵权'],
    ]);

  const franks = 'Kingdom of the Franks';
  const frankVacancy = '提乌德里克四世于737年去世，至743年才再立国王';
  add(franks,'《拉鲁斯百科全书》· 墨洛温王朝与宫相主政',
    'https://www.larousse.fr/encyclopedie/groupe-personnage/M%C3%A9rovingiens/132855',[
      [721,736,'查理·马特','宫相','拥立提乌德里克四世后主政'],
      [737,740,'查理·马特','宫相','国王去世后继续执政，未另立新王',frankVacancy],
    ]);
  add(franks,'《拉鲁斯百科全书》· 丕平与卡洛曼分掌法兰克',
    'https://www.larousse.fr/encyclopedie/personnage/wd/137560',[
      [741,742,'卡洛曼','宫相','掌奥斯特拉西亚、阿勒曼尼亚与图林根',frankVacancy],
      [741,742,'丕平三世','宫相','掌纽斯特里亚、勃艮第与普罗旺斯',frankVacancy],
      [743,746,'卡洛曼','宫相','拥立希尔德里克三世，与弟丕平分治，执掌东部'],
      [743,746,'丕平三世','宫相','与兄卡洛曼分治，掌纽斯特里亚、勃艮第与普罗旺斯'],
      [747,750,'丕平三世','宫相','卡洛曼退隐后独任宫相，751年即王位'],
    ]);

  const england = 'Kingdom of England';
  add(england,'爱尔兰皇家科学院《爱尔兰传记辞典》· 威廉·马歇尔',
    'https://www.dib.ie/index.php/biography/marshal-william-a5463',[
      [1216,1218,'威廉·马歇尔','摄政','彭布罗克伯爵，在亨利三世年幼时主持王党政府'],
    ]);
  add(england,'《牛津国家人物传记辞典》· 爱德华三世亲政前的政府',
    'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article/580297051',[
      [1327,1329,'法兰西的伊莎贝拉','王太后','与罗杰·莫蒂默共同掌政，爱德华三世于1330年亲政'],
      [1327,1329,'罗杰·莫蒂默','贵族领袖','与王太后伊莎贝拉主导爱德华三世初年的政府'],
    ]);
  add(england,'英国历史王宫 · 爱德华六世幼年时期的政府',
    'https://www.hrp.org.uk/tower-of-london/history-and-stories/lady-jane-grey/',[
      [1547,1548,'爱德华·西摩','护国公','爱德华六世的舅父，以护国公身份主持国政'],
      [1550,1552,'约翰·达德利','枢密院领袖','西摩下台后领导枢密院，治理爱德华六世的王国'],
    ]);

  const france = 'Kingdom of France';
  add(france,'《拉鲁斯百科全书》· 卡斯蒂利亚的布朗什',
    'https://www.larousse.fr/encyclopedie/personnage/Blanche_de_Castille/109055',[
      [1226,1233,'卡斯蒂利亚的布朗什','摄政王太后','路易九世幼年时主持王国政府'],
      [1248,1251,'卡斯蒂利亚的布朗什','摄政王太后','路易九世率十字军出征期间再度摄政'],
    ]);
  add(france,'《拉鲁斯百科全书》· 法国的摄政制度',
    'https://www.larousse.fr/encyclopedie/divers/r%C3%A9gences_de_lhistoire_de_France/182466',[
      [1356,1357,'王太子查理','国王代理人','让二世被俘期间以王太子身份主持政务，后为查理五世'],
      [1358,1359,'王太子查理','摄政','让二世被俘期间摄政，后为查理五世'],
    ]);
  add(france,'法国历史与科学研究委员会 · 玛丽·德·美第奇执政时期',
    'https://books.openedition.org/cths/pdf/2162#page=2',[
      [1610,1613,'玛丽·德·美第奇','摄政王太后','亨利四世遇刺后为幼王路易十三摄政'],
      [1614,1616,'玛丽·德·美第奇','王太后','路易十三成年后仍主持政府，1617年失势'],
    ]);
  add(france,'《拉鲁斯大百科全书》· 奥地利的安妮与马扎然',
    'https://www.larousse.fr/archives/grande-encyclopedie/page/5670',[
      [1643,1644,'奥地利的安妮','摄政王太后','路易十四幼年即位，王太后摄政并任命马扎然主持政府'],
      [1643,1644,'儒勒·马扎然','首席大臣','在王太后安妮的摄政之下主持政府'],
    ]);

  const scotland = 'Kingdom of Scotland';
  add(scotland,'英国王室 · 苏格兰护国官威廉·华莱士',
    'https://www.royal.uk/william-wallace-guardian-scotland',[
      [1297,1297,'威廉·华莱士','护国官','在苏格兰抵抗军控制区代表已退位的约翰·巴利奥尔执政，英军仍占据部分地区'],
    ]);
  add(scotland,'艾米·布莱克韦《十六世纪苏格兰的摄政》· 摄政年表',
    'https://api.pageplace.de/preview/DT0400.9781782044321_A42901660/preview-9781782044321_A42901660.pdf#page=13',[
      [1513,1513,'玛格丽特·都铎','摄政王太后','詹姆斯四世战死后，为幼子詹姆斯五世摄政'],
      [1515,1523,'约翰·斯图亚特','摄政','奥尔巴尼公爵，詹姆斯五世幼年时担任摄政，曾离境赴法'],
      [1524,1524,'玛格丽特·都铎','政务会议领袖','奥尔巴尼被解除摄政后，由王太后领导政务会议'],
      [1525,1527,'阿奇博尔德·道格拉斯','安格斯伯爵','控制幼王詹姆斯五世及其政府，至1528年国王亲政'],
      [1543,1553,'詹姆斯·汉密尔顿','摄政','阿伦伯爵，为幼年玛丽女王主持王国政府'],
      [1554,1559,'吉斯的玛丽','摄政王太后','接替阿伦伯爵，为其女玛丽女王摄政'],
      [1567,1569,'詹姆斯·斯图亚特','摄政','马里伯爵，代表幼年詹姆斯六世主持国王派政府'],
      [1570,1570,'马修·斯图亚特','摄政','伦诺克斯伯爵，代表幼年詹姆斯六世主持国王派政府'],
      [1571,1571,'约翰·厄斯金','摄政','马尔伯爵，代表幼年詹姆斯六世主持国王派政府'],
      [1572,1577,'詹姆斯·道格拉斯','摄政','莫顿伯爵，代表幼年詹姆斯六世执政'],
    ]);
  window.WEST_AUTHORITY = records;
})();
