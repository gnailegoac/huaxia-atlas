import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { gzipSync } from 'node:zlib';
import { buildOnline } from '../tools/build-online.mjs';

test('cold links request channel data only for enabled channels or after first use', async t=>{
  const dir=mkdtempSync(path.join(tmpdir(),'yushi-online-test-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  buildOnline(dir);
  const html=readFileSync(path.join(dir,'index.html'),'utf8');
  const readAsset=name=>readFileSync(path.join(dir,'boot',name));
  assert.match(html,/id="terrainPreview"[^>]+src="data:image\/webp;base64,/);
  assert.match(html,/window\.createAtlasGlobe=createAtlasGlobe/);
  const head=html.match(/<script>(window\.ATLAS_ASSETS=[\s\S]*?)<\/script>/)[1];
  function open(search) {
    const requests=[], scripts=[];
    const window={};
    runInNewContext(head,{window,URLSearchParams,location:{search},document:{
      createElement:()=>({remove(){}}),head:{append:el=>el.src ? scripts.push(el) : requests.push(el.href.slice('./boot/'.length))},
    }});
    return {window,requests,scripts};
  }
  for (const year of [-1700000,-104,250,1644]) {
    const {window,requests}=open('?year='+year);
    const manifest=window.ATLAS_ASSETS;
    const files=manifest.ranges.find(([from,to])=>from<=year && year<=to)?.[2]||[];
    assert.deepEqual(requests,[manifest.app,...files]);
    assert.equal(window.ATLAS_ONLINE.hasYear(year),year===-1700000);
    assert.ok(!Object.hasOwn(manifest, 'elevation'));
    assert.ok(!readAsset(manifest.app).includes('window.globeElevation'));
    assert.ok(!readAsset(manifest.app).includes('window.ATLAS_PERSON_TRACKS ='));
    // A return to multi-megabyte first opens is a regression even if the
    // annual lookups and static-site build still pass their functional tests.
    const bytes=gzipSync(html).length+requests.reduce((n,file)=>n+gzipSync(readAsset(file)).length,0);
    assert.ok(bytes<800*1024,year+' requires '+bytes+' gzip bytes before a territory can be selected');
  }
  for (const year of [1645,1949,1999,2000]) {
    const {window,requests}=open('?year='+year);
    const {app,ranges,modernPlaces}=window.ATLAS_ASSETS;
    const files=ranges.find(([from,to])=>from<=year && year<=to)[2];
    assert.equal(window.ATLAS_ONLINE.year,year);
    assert.deepEqual(requests,[app,...files,modernPlaces]);
    assert.equal(new Set(requests).size,requests.length);
  }
  const invalid=open('?year=2001'), normal=open('?year=250');
  assert.equal(invalid.window.ATLAS_ONLINE.year,250);
  assert.deepEqual(invalid.requests,normal.requests);
  for (const kinds of ['war','person','war,person','other']) {
    const {window,requests}=open('?year=250&channels='+kinds);
    assert.equal(requests.includes(window.ATLAS_ASSETS.channels),kinds!=='other');
  }
  const {window,scripts}=open('');
  const load=window.ATLAS_ONLINE.loadChannels;
  const request=load();
  assert.equal(load(),request);
  assert.equal(scripts.length,1);
  assert.equal(scripts[0].src,'./boot/'+window.ATLAS_ASSETS.channels);
  scripts[0].onerror(); await Promise.resolve();
  assert.match(scripts[1].src,/\?retry=/);
  scripts[1].onerror(); await assert.rejects(request);
  const retry=load(); scripts[2].onload(); await retry;
  assert.equal(load(),retry);
});
