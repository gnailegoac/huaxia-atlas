import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const globe = path.join(here, '../dist/globe');
const bucketYears = 50;
const lastRegionalYear = 1644;

// These tables are explicitly generated JSON arrays in classic scripts. Some
// generators leave a trailing comma after the final row. Do not parse or
// regenerate any of the surrounding chronology, attribution or lookup logic.
function table(source, name) {
  const match = source.match(new RegExp('^[ \\t]*const ' + name + ' = (\\[[\\s\\S]*?\\]);\\r?$', 'm'));
  if (!match) throw Error('Missing boundary table: ' + name);
  const rows = JSON.parse(match[1].replace(/,\s*]$/, ']'));
  const replace = expression => source.replace(match[0], () => '  const ' + name + ' = ' + expression + ';');
  return {rows, replace};
}

function read(name) {
  return readFileSync(path.join(globe, name + '.js'), 'utf8');
}

function writeBucket(dir, name, source) {
  const hash = createHash('sha256').update(source).digest('hex').slice(0, 16);
  const filename = name + '-' + hash + '.js';
  writeFileSync(path.join(dir, filename), source);
  return filename;
}

// Keep the modern gazetteer of polities and its dated shapes out of ancient
// starts. Each decade runs the original lookup with only its own rows/rings.
function modernBuckets(dir) {
  let template = read('modern-boundaries');
  const tables = {};
  for (const name of ['encoded','shapes','periods']) {
    const parsed = table(template,name);
    tables[name] = parsed.rows;
    template = parsed.replace('@@'+name+'@@');
  }
  const ranges = [], changes = new Set();
  const end = tables.periods.reduce((latest,row)=>Math.max(latest,row[1]),lastRegionalYear);
  for (const [from,to] of tables.periods) {
    changes.add(from);
    if (to<end) changes.add(to+1);
  }
  for (let from=lastRegionalYear+1; from<=end;) {
    const to = Math.min(end,Math.floor(from/10)*10+9);
    const encoded = [], shapes = [], periods = [];
    const ringIds = new Map(), shapeIds = new Map();
    for (const row of tables.periods) {
      if (row[0]>to || row[1]<from) continue;
      const shape = row[3];
      if (!shapeIds.has(shape)) {
        shapeIds.set(shape,shapes.length);
        shapes.push(tables.shapes[shape].map(polygon=>polygon.map(ring=>{
          if (!ringIds.has(ring)) {
            ringIds.set(ring,encoded.length);
            encoded.push(tables.encoded[ring]);
          }
          return ringIds.get(ring);
        })));
      }
      const copy = row.slice();
      copy[3] = shapeIds.get(shape);
      periods.push(copy);
    }
    if (!periods.length) throw Error('Missing modern boundaries for '+from+'–'+to);
    const subset = {encoded,shapes,periods};
    const source = template.replace(/@@(encoded|shapes|periods)@@/g,(_,name)=>JSON.stringify(subset[name]));
    const payload = `window.BOUNDARY_BUCKETS.addModern(${from},${to}, (function(window){\n${source}\nreturn window.modernRegionsAt;\n})({}));\n`;
    ranges.push([from,to,[writeBucket(dir,'modern-'+from,payload)]]);
    from=to+1;
  }
  return {ranges,changes:[...changes].sort((a,b)=>a-b)};
}

// Keep world rings in the source generator's signed-delta encoding, and local
// rings as their original double-precision coordinates. Only exact ring
// matches are shared. Preserve the order of polygons, holes and vertices.
export function buildBoundaryBuckets(outputDir) {
  mkdirSync(outputDir, {recursive: true});
  const world = read('world-boundaries');
  const worldTable = table(world, 'encoded');
  const rings = worldTable.rows.slice();
  const worldShapes = table(world, 'shapes').rows;
  const bucketIds = new Map();
  const localRingIds = new Map();
  const geometryIds = new Map();
  const geometries = [];
  function localGeometry(geometry) {
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    const refs = polygons.map(polygon => polygon.map(ring => {
      const key = JSON.stringify(ring);
      if (!localRingIds.has(key)) {
        localRingIds.set(key, rings.length);
        rings.push(ring);
      }
      return localRingIds.get(key);
    }));
    const shape = [geometry.type, refs];
    const key = JSON.stringify(shape);
    if (!geometryIds.has(key)) {
      geometryIds.set(key, geometries.length);
      geometries.push(shape);
    }
    return geometryIds.get(key);
  }
  function use(from, to, polygons) {
    for (let bucket = Math.floor(from / bucketYears); bucket <= Math.floor(to / bucketYears); bucket++) {
      if (!bucketIds.has(bucket)) bucketIds.set(bucket, new Set());
      const ids = bucketIds.get(bucket);
      for (const polygon of polygons) for (const id of polygon) ids.add(id);
    }
  }
  for (const [from, to, , id] of table(world, 'periods').rows) use(from, to, worldShapes[id]);
  const worldIndex = worldTable.replace('window.BOUNDARY_BUCKETS.rings');

  const annual = read('annual-boundaries');
  const annualTable = table(annual, 'geometries');
  const annualShapes = annualTable.rows.map(localGeometry);
  for (const {from, to, shape} of table(annual, 'intervals').rows) use(from, to, geometries[annualShapes[shape]][1]);
  const access = 'geometry: geometries[shape]';
  const annualIndex = annualTable.replace(JSON.stringify(annualShapes));
  if (!annualIndex.includes(access)) throw Error('Annual geometry accessor changed');
  const annualLazy = annualIndex.replace(access, 'get geometry(){return window.BOUNDARY_BUCKETS.geometry(geometries[shape]);}');

  function regional(name, shapeName, periodName, lastChange) {
    const source = read(name);
    const shapes = table(source, shapeName);
    const periods = table(source, periodName).rows;
    const records = shapes.rows.map(({geometry, ...fields}) => [fields, localGeometry(geometry)]);
    for (let i = 0; i < periods.length; i++) {
      const row = periods[i];
      const to = lastChange ? (periods[i + 1]?.[0] ?? lastChange + 1) - 1 : row[1];
      const ids = lastChange ? row[1] : row[3];
      for (const id of ids) use(row[0], to, geometries[records[id][1]][1]);
    }
    return shapes.replace(JSON.stringify(records) + '.map(([fields,id]) => ({...fields, get geometry(){return window.BOUNDARY_BUCKETS.geometry(id);}}))');
  }
  const qin = regional('qin-boundaries', 'regions', 'periods');
  const later = regional('later-boundaries', 'shapes', 'periods');
  const corrections = regional('dated-corrections', 'forms', 'changes', 280);
  const ranges = [];
  for (const [bucket, idSet] of [...bucketIds].sort(([a], [b]) => a - b)) {
    const ids = [...idSet].sort((a, b) => a - b);
    const from = bucket * bucketYears;
    const to = Math.min(from + bucketYears - 1, lastRegionalYear);
    const rows = ids.map(id => [id, rings[id]]);
    const payload = '// Exact boundary rings; credits and licences are in boundary-index.js.\nwindow.BOUNDARY_BUCKETS.add(' + JSON.stringify(rows) + ');\n';
    const filename = writeBucket(outputDir,'geometry-'+from,payload);
    ranges.push([from, to, [filename]]);
  }

  const modern = modernBuckets(outputDir);
  ranges.push(...modern.ranges);
  const header = `// Generated by tools/build-boundary-buckets.mjs from the credited source datasets.
(() => {
  const rings = [];
  const shapes = ${JSON.stringify(geometries)};
  const ranges = ${JSON.stringify(ranges)};
  const cache = new Map();
  const modernByYear = new Map();
  let modernLookup;
  window.modernRegionsAt = year => modernByYear.get(year)?.(year) || [];
  window.modernRegionsAt.changeYears = ${JSON.stringify(modern.changes)};
  window.modernRegionsAt.labelFor = key => modernLookup?.labelFor(key);
  window.BOUNDARY_BUCKETS = {
    rings,
    addModern(from,to,lookup) {
      modernLookup = lookup;
      for (let y=from;y<=to;y++) modernByYear.set(y,lookup);
    },
    forYear(year) {
      if (!Number.isInteger(year) || year === 0) return [];
      return ranges.find(([from, to]) => from <= year && year <= to)?.[2] || [];
    },
    add(rows) {
      for (const [id, ring] of rows) if (rings[id] === undefined) rings[id] = ring;
    },
    geometry(id) {
      if (!cache.has(id)) {
        const [type, refs] = shapes[id];
        const polygons = refs.map(polygon => polygon.map(ringId => {
          if (rings[ringId] === undefined) throw Error('Boundary data has not loaded for this year');
          return rings[ringId];
        }));
        cache.set(id, {type, coordinates: type === 'Polygon' ? polygons[0] : polygons});
      }
      return cache.get(id);
    }
  };
})();`;
  const index = [header, annualLazy, qin, later, corrections, worldIndex].join('\n');
  writeFileSync(path.join(outputDir, 'boundary-index.js'), index);
  return {ranges};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw Error('Usage: node tools/build-boundary-buckets.mjs <output-dir>');
  const {ranges} = buildBoundaryBuckets(process.argv[2]);
  console.log('Built ' + ranges.length + ' boundary intervals.');
}
