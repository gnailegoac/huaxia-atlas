import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { gzipSync } from 'node:zlib';
import { packHydro } from '../tools/pack-hydro.mjs';

test('packed hydrography reproduces every field and ordered coordinate in both datasets', () => {
  const original = createContext({ window: {} });
  const online = createContext({ window: {}, atob });
  for (const file of ['../dist/assets/geo/globe/hydro.js', '../dist/globe/world-physical.js']) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    const packed = packHydro(source);
    runInContext(source, original);
    runInContext(packed, online);
    // Bring both VMs' arrays and objects into this realm without converting
    // their numbers to strings or losing the sign of a zero.
    assert.deepEqual(structuredClone(online.window), structuredClone(original.window));
    assert.ok(gzipSync(packed).length < gzipSync(source).length, file);
  }
});

test('mixed precision and signed zeros survive beside packed coordinate lines', () => {
  const source = `window.testShape = {"coordinates":[
    [[0.001,0.003],[1.234,-0.125]],
    [[-179.9999,89.1234],[179.9999,-89.1234]],
    [[1.23456789,9],[1.2345,2.6789]],
    [[-0,0],[0,-0]]
  ]};`;
  const packed = packHydro(source);
  assert.match(packed, /readHydroLine\(2,1000\)/);
  assert.match(packed, /readHydroLine\(2,10000\)/);
  const original = createContext({ window: {} });
  const online = createContext({ window: {}, atob });
  runInContext(source, original);
  runInContext(packed, online);
  assert.deepEqual(structuredClone(online.window), structuredClone(original.window));
  assert.ok(Object.is(online.window.testShape.coordinates[3][0][0], -0));
});
