'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadAtlas(distPath = path.resolve(__dirname, '../dist')) {
  // Each build has its own window, including its caches and lazily decoded rings.
  const atlas = {};
  const html = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');
  const scripts = html.matchAll(/<script\b[^>]*\bsrc=["']\.\/([^"'?]+)(?:\?[^"']*)?["'][^>]*>/g);
  for (const [, script] of scripts) {
    const filename = path.resolve(distPath, script);
    vm.compileFunction(fs.readFileSync(filename, 'utf8'), ['window'], {filename})(atlas);
    if (script === 'globe/polity-info.js' && atlas.GLOBE_HISTORY) return atlas;
  }
  throw Error('The deployed script order did not initialize the atlas history and polity data.');
}

// Content IDs allow two independently constructed per-year seats or composite
// territories to compare equal. Polygon arrays (including holes) are immutable
// and reused by the deployed geometry decoder and regional map supplements.
function makeFrameKey() {
  const records = new WeakMap();
  const polygons = new WeakMap();
  const contents = new Map();
  let nextPolygon = 0;
  function polygonId(parts) {
    if (!polygons.has(parts)) polygons.set(parts, ++nextPolygon);
    return polygons.get(parts);
  }
  function recordId(item) {
    if (!records.has(item)) {
      const key = JSON.stringify(item, (key, value) => {
        if (key !== 'geometry' || !value) return value;
        const parts = value.type === 'Polygon' ? [value.coordinates] : value.coordinates;
        return [value.type, parts.map(polygonId)];
      });
      if (!contents.has(key)) contents.set(key, contents.size + 1);
      records.set(item, contents.get(key));
    }
    return records.get(item);
  }
  return ({year, regions, places, ...metadata}) =>
    JSON.stringify([metadata, regions.map(recordId), places.map(recordId)]);
}

// Before the first polygon, the production frame is a union of dated place
// intervals and single-year source observations. Include both ends of every
// interval and the year after every observation, even in the oldest periods.
function* framesByPeriod(atlas, frameKey) {
  const {firstYear, lastYear, atYear, eras} = atlas.GLOBE_HISTORY;
  const firstBoundary = Math.max(firstYear, Math.min(
    lastYear + 1, ...atlas.worldRegionsAt.changeYears, ...atlas.periodAtlasAt.changeYears,
    ...atlas.laterAtlasAt.changeYears, ...atlas.annualControlAt.changeYears,
    ...atlas.ANNUAL_BOUNDARIES.map(r => r.from),
    ...atlas.ATLAS.frames.filter(frame => frame.regions.length).map(frame => frame.year)
  ));
  const changes = new Set([firstYear, firstBoundary, 1, ...atlas.worldPlacesAt.changeYears]);
  for (const {start, end} of eras) { changes.add(start); changes.add(end + 1); }
  for (const {from, to} of [...atlas.ATLAS_DATED_PLACES, ...atlas.ANNUAL_BOUNDARY_NOTES]) {
    changes.add(from);
    changes.add(to + 1);
  }
  for (const {year} of atlas.ATLAS.frames) { changes.add(year); changes.add(year + 1); }
  const starts = [...changes].filter(y => y !== 0 && firstYear <= y && y <= firstBoundary).sort((a,b) => a-b);
  for (let i = 0; i + 1 < starts.length; i++) {
    const from = starts[i], to = starts[i+1] === 1 ? -1 : starts[i+1] - 1;
    const frame = atYear(from);
    const end = from === to ? frame : atYear(to);
    if (frame.regions.length || end.regions.length || frameKey(frame) !== frameKey(end)) {
      throw Error('Nonconstant early atlas interval ' + from + ' to ' + to);
    }
    yield {from, to, frame};
  }
  for (let year = firstBoundary; year <= lastYear; year++) {
    if (year !== 0) yield {from:year, to:year, frame:atYear(year)};
  }
}

// Public contract: each inclusive interval has exactly the same ordered regions
// and places as its representative frame. Intervals never cross year zero.
function* yearStates(atlas) {
  const frameKey = makeFrameKey();
  let current, currentKey;
  for (const next of framesByPeriod(atlas, frameKey)) {
    const key = frameKey(next.frame);
    if (current && current.to + 1 === next.from && key === currentKey) {
      current.to = next.to;
    } else {
      if (current) yield current;
      current = next;
      currentKey = key;
    }
  }
  if (current) yield current;
}

module.exports = {loadAtlas, yearStates};
