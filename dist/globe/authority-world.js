(() => {
  'use strict';
  const records=[];
  function add(polity,source,sourceUrl,terms,office=false) {
    for(const [from,to,name,role,scope] of terms) {
      records.push({area:'world',polity,from,to,name,role,scope,source,sourceUrl,office});
    }
  }
  const rome='Roman Republic';
  add(rome,'Liv Mariah Yarrow · 罗马共和国年表',
    'https://assets.cambridge.org/97811070/13735/frontmatter/9781107013735_frontmatter.pdf#page=35',[
      [-82,-82,'卢基乌斯·科尔内利乌斯·苏拉','独裁官','内战胜利后取得重订共和国政制的权力'],
    ]);
  add(rome,'F. Vervaet · 苏拉辞去独裁官职的年代与争议',
    'https://revistas.usal.es/uno/index.php/0213-2052/article/view/shha2018363182',[
      [-81,-80,'卢基乌斯·科尔内利乌斯·苏拉','共和国政制重建者','苏拉主导政制改革。其辞去独裁官的具体日期有前81至前79年间的不同说法'],
    ]);
  add(rome,'Livius · 恺撒的独裁官任期',
    'https://www.livius.org/articles/person/caesar/caesar-08/',[
      [-48,-48,'盖乌斯·尤利乌斯·恺撒','独裁官','法萨卢斯战役后再次获任独裁官，内战仍在继续'],
      [-46,-45,'盖乌斯·尤利乌斯·恺撒','独裁官','获授十年独裁官任期'],
    ]);
  add(rome,'《剑桥古代史》· 后三头执政',
    'https://www.cambridge.org/core/books/abs/the-cambridge-ancient-history/the-triumviral-period/5F816A71A7ADD196AB9985A2C5FA09C4',[
      [-43,-37,'屋大维','三人执政','与安东尼、雷必达共同获授权重组共和国'],
      [-43,-37,'马克·安东尼','三人执政','与屋大维、雷必达分掌军队和行省'],
      [-43,-37,'马尔库斯·埃米利乌斯·雷必达','三人执政','与屋大维、安东尼共掌政权'],
    ]);
  add(rome,'剑桥大学出版社 · 后三头执政年表',
    'https://assets.cambridge.org/97811070/32248/frontmatter/9781107032248_frontmatter.pdf#page=23',[
      [-36,-33,'屋大维','三人执政','雷必达失势后控制西部'],
      [-36,-33,'马克·安东尼','三人执政','掌东部行省及军队'],
    ]);
  add(rome,'Livius · 屋大维掌权与历年职务',
    'https://www.livius.org/articles/person/augustus',[
      [-31,-31,'屋大维','西部军队统帅','在亚克兴获胜后取得军事优势，安东尼与克娄巴特拉退至埃及'],
      [-30,-28,'屋大维','独掌军政','安东尼死后吞并埃及，前27年获称奥古斯都'],
    ]);

  add('Palmyrene Empire','大都会艺术博物馆 · 帕尔米拉的王位继承与摄政',
    'https://resources.metmuseum.org/resources/metpublications/pdf/The_World_between_Empires_Art_and_Identity_in_the_Ancient_Middle_East.pdf#page=279',[
      [267,271,'芝诺比娅','摄政','以年幼的瓦巴拉图斯之名治理帕尔米拉及其控制区'],
    ]);
  add('Kingdom of Hungary','匈牙利历史研究所 · 匈雅提摄政与拉斯洛五世',
    'https://arpad.abtk.hu/images/munkatarsak/psalmus_i_1_4_fejezet.pdf#page=274',[
      [1446,1451,'匈雅提·亚诺什','摄政总督','由匈牙利贵族选出，在幼王拉斯洛五世缺席时主持政务'],
    ]);
  const florence='Republic of Florence';
  const tratte='布朗大学 · 佛罗伦萨公职档案与政制沿革';
  const tratteUrl='https://cds.library.brown.edu/projects/tratte/historicalOverview.html';
  add(florence,tratte,tratteUrl,[
    [1434,1463,'科西莫·德·美第奇','美第奇家族领袖','流放归来后，借助支持者影响执政团和官员遴选'],
    [1464,1468,'皮耶罗·德·美第奇','美第奇家族领袖','科西莫之子，继承家族在共和国政务中的主导地位'],
    [1469,1491,'洛伦佐·德·美第奇','美第奇家族领袖','外号「豪华者」，通过家族和盟友影响共和国政务'],
    [1492,1493,'皮耶罗·德·美第奇','美第奇家族领袖','洛伦佐之子，至1494年11月被逐'],
    [1512,1512,'乔瓦尼·德·美第奇','枢机主教','美第奇派恢复对佛罗伦萨的控制，次年当选教宗'],
  ]);
  add(florence,tratte,tratteUrl,[
    [1494,1501,'大议会','执政机构','1494年12月设立，次年开始选举公职人员；执政团继续办理日常政务'],
    [1502,1511,'皮耶罗·索德里尼','终身正义旗手','由大议会选举，主持共和国执政团'],
    [1527,1528,'尼科洛·卡波尼','正义旗手','美第奇家族失势后当选，主持共和国执政团'],
    [1529,1529,'弗朗切斯科·卡尔杜奇','正义旗手','4月接任，在佛罗伦萨遭围攻期间主持共和国执政团'],
  ],true);
  const dutch='Dutch Republic';
  add(dutch,'荷兰王室 · 各省执政的任期与职权',
    'https://www.koninklijkhuis.nl/onderwerpen/koninklijk-huis/geschiedenis/stadhouders',[
      [1588,1624,'拿骚的毛里茨','省执政','任荷兰、泽兰等省执政，统率共和国军队'],
      [1625,1644,'弗雷德里克·亨德里克','省执政','承接毛里茨在荷兰、泽兰等省的职务，统率共和国军队'],
    ],true);
  add(dutch,'弗里斯兰皇家学会 · 历任省执政',
    'https://koninklijkfriesgenootschap.nl/wp-content/uploads/2021/01/DVF_1970_50.pdf#page=58',[
      [1588,1619,'威廉·路德维希','省执政','受弗里斯兰省委任'],
      [1620,1631,'恩斯特·卡西米尔','省执政','受弗里斯兰省委任'],
      [1632,1639,'亨德里克·卡西米尔一世','省执政','受弗里斯兰省委任'],
      [1640,1644,'威廉·弗雷德里克','省执政','受弗里斯兰省委任'],
    ],true);
  add(dutch,'荷兰国家档案馆 · 奥尔登巴内费尔特档案',
    'https://www.nationaalarchief.nl/onderzoeken/archief/3.01.14/beschrijving/context',[
      [1588,1617,'约翰·范·奥尔登巴内费尔特','荷兰省法律顾问','领导荷兰省出席联省议会的代表团，主持政务与外交，1618年被捕'],
    ]);
  records.push({
    area:'world',polity:'Polish-Lithuanian Commonwealth',from:1572,to:1572,
    name:'雅库布·乌汉斯基',role:'空位期摄政',scope:'格涅兹诺总主教，主持新王选举前的临时政务',
    throneStatus:'vacant',throneNote:'齐格蒙特二世去世，新王于次年选出',
    source:'波兰教育平台 · 首次王位空缺与自由选王',
    sourceUrl:'https://zpe.gov.pl/a/przeczytaj/DFSqqw7qB',
  });
  window.WORLD_AUTHORITY=records;
})();
