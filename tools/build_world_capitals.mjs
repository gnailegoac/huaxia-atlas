// Build with Node 20+: node tools/build_world_capitals.mjs [cache-directory]
//
// Each reviewed tenure names an exact boundary entity and pins the city and
// polity revisions. A bare P36 statement is insufficient evidence of dates.
// Independent historical references can narrow or correct the Wikidata record.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const cache = process.argv[2] || path.join(os.tmpdir(), 'yushi-wikidata-capital-revisions');
const references = {
  shabwa: ["法国文化部 · 哈德拉毛王都沙卜瓦","https://archeologie.culture.gouv.fr/en/shabwah-ancient-capital-hadramawt"],
  vagharshapat: ["《伊朗百科全书》· 亚美尼亚的安息时期","https://www.iranicaonline.org/articles/armenia-ii/"],
  gupta: ["印度英迪拉·甘地国家艺术中心藏本 · 笈多王都","https://ignca.gov.in/Asi_data/35430.pdf#page=7"],
  vatapi: ["印度考古文献 · 瓦塔皮遮娄其王系","https://ignca.gov.in/Asi_data/12050.pdf#page=26"],
  kanchi: ["印度世界遗产预备名单 · 帕拉瓦王都建志补罗","https://whc.unesco.org/en/tentativelists/6528/"],
  pavia: ["牛津大学出版社 · 中古帕维亚沿革","https://api.pageplace.de/preview/DT0400.9780191514593_A23533536/preview-9780191514593_A23533536.pdf#page=13"],
  pliska: ["保加利亚旅游部 · 普利斯卡汗都","https://www.tourism.government.bg/en/content/pliska"],
  preslav: ["保加利亚外交部 · 普雷斯拉夫王都","https://www.mfa.bg/upload/113653/codex_suprasliensis_070811.pdf#page=7"],
  srivijaya: ["《东南亚早期考古学牛津手册》· 室利佛逝","https://academic.oup.com/edited-volume/42054/chapter-abstract/355848271"],
  thanjavur: ["印度坦贾武尔地区普查手册 · 朱罗王都","https://censusindia.gov.in/nada/index.php/catalog/45368/download/49518/DH_2011_3319_PART_B_DCHB_THANJAVUR.pdf#page=16"],
  gangai: ["泰米尔数字图书馆 · 甘加孔达朱罗普拉姆铭文","https://tamildigitallibrary.in/assets/docs/uploads/catalogue_article_file/BOK/upload/2026/04/TVA_TVA_BOK_062989/upload_primary_20260401125209404_20260401114754.pdf#page=198"],
  manyakh: ["马哈拉施特拉邦志 · 后遮娄其王朝都城","https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/History%20Part/chapter_9.pdf#page=24"],
  yotkan: ["《故宫博物院院刊》· 于阗王城与约特干遗址","https://www.dpm.org.cn/journal/262482.html"],
  esztergom: ["埃斯泰尔戈姆市 · 阿尔帕德王廷","https://esztergom.hu/en/en_history/161-history"],
  gniezno: ["格涅兹诺市 · 皮亚斯特王朝早期驻地","https://www.gniezno.eu/cms/20274/historia"],
  cordoba: ["联合国教科文组织 · 科尔多瓦历史中心","https://whc.unesco.org/en/list/313/"],
  zahra: ["联合国教科文组织 · 扎赫拉宫城遗址","https://whc.unesco.org/en/list/1560/"],
  oviedo: ["联合国教科文组织 · 奥维耶多与阿斯图里亚斯王国","https://whc.unesco.org/document/153171#page=1"],
  leon: ["莱昂市 · 王都沿革","https://www.aytoleon.es/es/actualidad/noticias/articulos/SiteAssets/Lists/EntradasDeBlog/AllPosts/GUIA%20LEON%20EN%20ESPA%C3%91OL.pdf#page=4"],
  seleucids: ["《伊朗百科全书》· 塞琉古王都","https://www.iranicaonline.org/articles/seleucus-kings/"],
  venice: ["联合国教科文组织 · 威尼斯及其潟湖","https://whc.unesco.org/en/list/394/"],
  kohker: ["联合国教科文组织 · 林伽补罗古城","https://whc.unesco.org/en/list/1667/"],
  ani: ["阿尼世界遗产申报档案 · 巴格拉提德王都","https://whc.unesco.org/uploads/nominations/1518.pdf#page=52"],
  tbilisi: ["国际古迹遗址理事会 · 第比利斯历史","https://whc.unesco.org/document/1295#page=4"],
  vilnius: ["联合国教科文组织 · 维尔纽斯历史中心","https://whc.unesco.org/en/list/541/"],
  burma: ["日本土木学会 · 缅甸历代都城","https://www.jstage.jst.go.jp/article/journalofjsce/9/1/9_184/_pdf#page=3"],
  timur: ["联合国教科文组织 · 沙哈鲁的赫拉特宫廷","https://media.unesco.org/sites/default/files/webform/mow001/prince_bayasanghors_book_of_the_kings.pdf#page=4"],
  savoy: ["萨瓦省遗产机构 · 公爵城堡史","https://patrimoines.savoie.fr/web/psp_37795/l-histoire-du-chateau"],
  mrauku: ["联合国教科文组织 · 妙乌王城","https://whc.unesco.org/en/tentativelists/824/"],
  madrid: ["西班牙国家统计局 · 马德里与巴利亚多利德的宫廷","https://www.ine.es/explica/cervantes/index.html"],
  golconda: ["印度世界遗产预备名单 · 库特布沙希王朝都城","https://whc.unesco.org/en/tentativelists/5573/"],
  moscow: ["联合国教科文组织 · 克里姆林宫与莫斯科","https://whc.unesco.org/en/list/545/"],
  kotagede: ["日惹文化厅 · 马打蓝王都哥打格德","https://budaya.jogjaprov.go.id/berita/detail/1592-menelusuri-jejak-kerajaan-mataram-islam-di-kotagede"],
  karta: ["日惹文化遗产数据库 · 马打蓝王廷迁往卡尔塔","https://jogjacagar.jogjaprov.go.id/detail/915/kawasan-cagar-budaya-kotagede"],
  kazan: ["联合国教科文组织 · 喀山克里姆林宫","https://whc.unesco.org/en/list/980/"],
  novgorod: ["诺夫哥罗德世界遗产管理档案 · 共和国首府","https://whc.unesco.org/document/194955#page=20"],
  ragusa: ["杜布罗夫尼克市 · 拉古萨共和国沿革","https://www.dubrovnik.hr/uploads/pages/350/Dubrovnik-Management-plan-ENG.pdf#page=14"],
  lanna: ["泰国世界遗产预备名单 · 兰纳都城清迈","https://whc.unesco.org/en/tentativelists/6003/"],
  melaka: ["联合国教科文组织 · 马六甲历史城市","https://whc.unesco.org/en/list/1223/"],
  songhai: ["联合国教科文组织 · 桑海王都加奥","https://whc.unesco.org/en/list/1139/"],
  dongola: ["华沙大学考古队 · 马库里亚王都通古尔","https://repozytorium.uw.edu.pl/entities/publication/d80c9c6b-4b15-440d-a281-271d4c52103e"],
  purepecha: ["墨西哥国家人类学与历史研究所 · 普雷佩查王都","https://lugares.inah.gob.mx/es/node/5548"],
  tunis: ["联合国教科文组织 · 突尼斯古城","https://whc.unesco.org/en/list/36/"],
  shuri: ["冲绳县 · 首里城与琉球王国","https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/685/sekaiisan_panfu_eh.pdf#page=4"],
  naples: ["联合国教科文组织 · 那不勒斯历史中心","https://whc.unesco.org/en/list/726/"],
  fez: ["《剑桥非洲史》· 瓦塔斯王朝定都非斯","https://sahistory.org.za/sites/default/files/archive-files3/roland_oliver_the_cambridge_history_of_africa_vbook4you.pdf#page=411"],
  tlemcen: ["《建筑学期刊》· 宰扬王朝与特莱姆森","https://pp.bme.hu/ar/article/download/12713/8191#page=1"],
};

const input = await readFile(path.join(root, 'tools/world-capital-tenures.tsv'), 'utf8');
const [header, ...lines] = input.trim().split(/\r?\n/);
const columns = header.split('\t');
const tenures = lines.map(line => {
  const values = line.split('\t');
  if (values.length !== columns.length) throw new Error('Incomplete tenure: ' + line);
  return Object.fromEntries(columns.map((key, i) => [key, values[i]]));
});

const boundaryFile = await readFile(path.join(root, 'dist/globe/world-boundaries.js'), 'utf8');
const entities = JSON.parse(boundaryFile.split('const entities = ')[1].split(';')[0]);
const periods = JSON.parse(boundaryFile.split('const periods = ')[1].split(';')[0]);
const revisions = [...new Set(tenures.flatMap(row => [row.polityRevision, row.placeRevision]))];
const pinned = new Map();
await mkdir(cache, {recursive:true});

async function loadRevision(pin) {
  const [id, revision] = pin.split('@');
  if (!/^Q\d+$/.test(id) || !/^\d+$/.test(revision)) throw new Error('Invalid revision: ' + pin);
  const local = path.join(cache, pin + '.json');
  try {
    const entry = JSON.parse(await readFile(local, 'utf8'));
    if (entry.id === id && String(entry.lastrevid) === revision) return entry;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const url = 'https://www.wikidata.org/wiki/Special:EntityData/' + id + '.json?revision=' + revision;
  const response = await fetch(url, {headers:{'User-Agent':'YushiAtlas/1.0 (https://github.com/gnailegoac/yushi-atlas)'}});
  if (!response.ok) throw new Error(response.status + ' ' + url);
  const item = (await response.json()).entities[id];
  if (String(item.lastrevid) !== revision) throw new Error('Unexpected revision: ' + url);
  const entry = {id, lastrevid:item.lastrevid, english:item.labels.en?.value,
    capitals:item.claims.P36 || [], locations:item.claims.P625 || []};
  await writeFile(local, JSON.stringify(entry));
  return entry;
}

async function worker() {
  while (revisions.length) {
    const pin = revisions.pop();
    pinned.set(pin, await loadRevision(pin));
  }
}
await Promise.all([worker(),worker(),worker()]);

function qualifiedYear(statement, key) {
  const times = statement.qualifiers?.[key] || [];
  if (times.length !== 1) return null;
  const value = times[0].datavalue?.value;
  if (!value || value.precision < 9 || value.before || value.after) return null;
  return Number(value.time.match(/^[+-]\d+/)[0]);
}

const records = tenures.map(row => {
  const polity = pinned.get(row.polityRevision), place = pinned.get(row.placeRevision);
  const from = Number(row.from), to = Number(row.to);
  if (![from,to].every(y => Number.isInteger(y) && y !== 0 && y >= -3400 && y <= 1644) || from > to) {
    throw new Error('Invalid tenure: ' + row.polity);
  }
  const mapped = periods.some(([start,end,index]) => {
    const [original,,id] = entities[index];
    return original === row.polity && id === polity.id && start <= to && from <= end;
  });
  if (!mapped) throw new Error('No matching dated map entity: ' + row.polity + ' ' + from);
  const candidates = place.locations.filter(s => s.rank !== 'deprecated' &&
    s.mainsnak.datavalue?.value.globe?.endsWith('/Q2'));
  // For the two Bulgarian royal sites the namesake modern town stands outside
  // the old walls. Use the heritage route's surveyed archaeological locations.
  const historicalLocations = {
    Q318889: {longitude:27.115,latitude:43.387}, // www.cyril-methodius.eu/heritage-sites/archeological-reserve-pliska/
    Q243616: {longitude:26.815,latitude:43.153}, // www.cyril-methodius.eu/heritage-sites/veliki-preslav/
  };
  const location = historicalLocations[place.id] ||
    (candidates.find(s => s.rank === 'preferred') || candidates[0])?.mainsnak.datavalue.value;
  if (!location) throw new Error('No coordinates for ' + place.id);
  let reference = references[row.source];
  if (row.source === 'wikidata') {
    const statement = polity.capitals.find(s => {
      if (s.rank === 'deprecated' || s.mainsnak.datavalue?.value.id !== place.id) return false;
      const start = qualifiedYear(s,'P580'), end = qualifiedYear(s,'P582');
      return start !== null && end !== null && start <= from && to < end;
    });
    if (!statement) throw new Error('Missing dated capital statement for ' + row.polity + ' ' + row.from + ' ' + row.name);
    reference = ['Wikidata · '+polity.english+' 都城分期', 'https://www.wikidata.org/wiki/Special:PermanentLink/' + polity.lastrevid + '#P36'];
  }
  if (!reference) throw new Error('Unknown reference: ' + row.source);
  const aliases = [place.english].filter(Boolean);
  return [row.polity,from,to,row.name,Number(location.longitude.toFixed(3)),Number(location.latitude.toFixed(3)),
    row.zone,row.kind,aliases,...reference];
});

const output = '// Generated by tools/build_world_capitals.mjs from individually reviewed tenures.\n' +
  '// Year-end records; Wikidata geographic facts are CC0.\nwindow.WORLD_CAPITAL_RECORDS = [\n' +
  records.map(row => '  '+JSON.stringify(row)).join(',\n') +
  '\n].map(([polity,from,to,name,lon,lat,zone,kind,aliases,source,sourceUrl]) =>\n' +
  '  ({polity,from,to,name,lon,lat,zone,kind,aliases,source,sourceUrl}));\n';
await writeFile(path.join(root,'dist/globe/world-capitals-data.js'), output);
console.log(records.length + ' capital tenures across ' + new Set(records.map(r=>r[0])).size + ' boundary entities.');
