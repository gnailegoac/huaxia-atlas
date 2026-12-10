const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
require('../dist/globe/regional-rulers.js');
const records = window.REGIONAL_RULER_RECORDS;
const ruler = (polity, year) =>
  records.find(row => row.polity === polity && row.from <= year && year <= row.to)?.name;

test('each regional polity has at most one sourced ruler for the same year', () => {
  for (const polity of new Set(records.map(row => row.polity))) {
    const rows = records.filter(row => row.polity === polity).sort((a, b) => a.from - b.from);
    rows.forEach((row, index) => {
      assert.ok(row.from <= row.to && row.from !== 0 && row.to !== 0, polity);
      assert.ok(row.name && row.kind && row.source && row.sourceUrl.startsWith('https://'), polity);
      if (index > 0) assert.ok(rows[index - 1].to < row.from, polity + ' ' + row.from);
    });
  }
});

test('rulers match individual states and civil years, including disputed successions', () => {
  for (const [state, year, expected] of [
    ['齐', -650, '齐桓公'], ['楚', -600, '楚庄王'], ['魏', -260, '魏安釐王'],
    ['秦', -260, '秦昭襄王'], ['赵', -260, '赵孝成王'], ['燕', -260, '燕武成王'],
    ['周', -260, '周赧王'], ['周王畿', -260, undefined],
    ['西汉', -49, '刘询'], ['西汉', -48, '刘奭'], ['西汉', 6, undefined],
    ['匈奴', -57, undefined], ['南匈奴', 141, undefined],
    ['东晋', 371, '司马奕'], ['东晋', 372, '司马曜'],
    ['后凉', 399, '吕光'], ['后凉', 400, '吕纂'],
    ['唐', 683, undefined], ['唐', 684, '李旦'], ['唐', 900, '李裕'], ['唐', 901, '李晔'],
    ['吐蕃', 770, '赤松德赞'], ['大理', 1100, '段正淳'], ['渤海', 800, '大嵩璘'],
    ['北宋', 1125, '赵佶'], ['北宋', 1126, '赵桓'],
    ['大蒙古国', 1248, undefined], ['元', 1332, undefined], ['元', 1333, '妥懽帖睦尔'],
  ]) assert.equal(ruler(state, year), expected, state + ' ' + year);
});
