'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const {loadAtlas, yearStates} = require('../tools/atlas-year-states.cjs');

test('density audit periods cover every historical year and preserve regional overlays and dated points', () => {
  const atlas = loadAtlas();
  const history = atlas.GLOBE_HISTORY;
  const examples = new Set([-30001, -30000, -29999, -3400, -260, -1, 1, 633, 1227, 1644]);
  let next = history.firstYear, total = 0;
  for (const {from, to, frame} of yearStates(atlas)) {
    assert.equal(from, next);
    assert.ok(from <= to && (to < 0 || from > 0));
    total += to - from + 1;
    next = to === -1 ? 1 : to + 1;
    for (const year of examples) {
      if (year < from || year > to) continue;
      const expected = history.atYear(year);
      assert.deepEqual(frame.regions, expected.regions);
      assert.deepEqual(frame.places, expected.places);
      if (year >= -30001 && year <= -29999) {
        assert.equal(frame.places.some(p => p.name === '山顶洞遗址'), year === -30000);
      }
      if (year === 1227) assert.ok(frame.regions.some(r => r.supplement));
      if (year === 1644) assert.ok(frame.regions.some(r => r.overlayLocal));
      examples.delete(year);
    }
  }
  assert.equal(examples.size, 0);
  assert.equal(next, history.lastYear + 1);
  assert.equal(total, history.lastYear - history.firstYear);
});
