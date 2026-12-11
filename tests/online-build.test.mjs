import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { gzipSync } from 'node:zlib';
import { buildOnline } from '../tools/build-online.mjs';

test('a cold link preloads only the app and its date, with terrain and renderer already in the page', t=>{
  const dir=mkdtempSync(path.join(tmpdir(),'yushi-online-test-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  buildOnline(dir);
  const html=readFileSync(path.join(dir,'index.html'),'utf8');
  const readAsset=name=>readFileSync(path.join(dir,'boot',name));
  assert.match(html,/id="terrainPreview"[^>]+src="data:image\/webp;base64,/);
  assert.match(html,/window\.createAtlasGlobe=createAtlasGlobe/);
  const head=html.match(/<script>(window\.ATLAS_ASSETS=[\s\S]*?)<\/script>/)[1];
  for (const year of [-1700000,-104,250,1644]) {
    const requests=[];
    const window={};
    runInNewContext(head,{window,URLSearchParams,location:{search:'?year='+year},document:{
      createElement:()=>({}),head:{append:el=>requests.push(el.href.slice('./boot/'.length))},
    }});
    const manifest=window.ATLAS_ASSETS;
    const files=manifest.ranges.find(([from,to])=>from<=year && year<=to)?.[2]||[];
    assert.deepEqual(requests,[manifest.app,...files]);
    assert.equal(window.ATLAS_ONLINE.hasYear(year),year===-1700000);
    assert.ok(!requests.includes(manifest.elevation));
    assert.match(readAsset(manifest.elevation).toString(),/window\.globeElevation/);
    // A return to multi-megabyte first opens is a regression even if the
    // annual lookups and static-site build still pass their functional tests.
    const bytes=gzipSync(html).length+requests.reduce((n,file)=>n+gzipSync(readAsset(file)).length,0);
    assert.ok(bytes<1024*1024,year+' requires '+bytes+' gzip bytes before a territory can be selected');
  }
});
