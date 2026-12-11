// The online build embeds this loader in the head. Offline uses the same
// application modules with all geometry already present.
(() => {
  'use strict';
  const {app,ranges,channels,modernPlaces}=window.ATLAS_ASSETS;
  const params=new URLSearchParams(location.search);
  const raw=params.get('year')||'';
  const year=/^-?\d+$/.test(raw) && +raw!==0 && +raw>=-1700000 && +raw<=ranges.at(-1)[1] ? +raw : 250;
  function filesFor(y){
    const files=ranges.find(([from,to])=>from<=y && y<=to)?.[2]||[];
    return y>=1645 ? [...files,modernPlaces] : files;
  }
  const loads=new Map(), complete=new Set(), failed=new Set();
  const url=file=>'./boot/'+file;
  const wantsChannels=(params.get('channels')||'').split(',').some(kind=>kind==='war' || kind==='person');
  const initialFiles=[app,...filesFor(year)];
  if(wantsChannels)initialFiles.push(channels);
  for (const file of initialFiles) {
    const hint=document.createElement('link');
    hint.rel='preload';hint.as='script';hint.href=url(file);
    document.head.append(hint);
  }
  function download(file,retry,entry) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      entry.script=script;
      if (entry.background) script.fetchPriority='low';
      script.src=url(file)+(retry?'?retry='+Date.now():'');
      script.onload=resolve;
      script.onerror=()=>{script.remove();reject(Error(file));};
      document.head.append(script);
    });
  }
  function load(file,background=false) {
    let entry=loads.get(file);
    if (!entry) {
      entry={background};
      entry.promise=download(file,failed.has(file),entry).catch(error=>{
        if (entry.background) throw error;
        return download(file,true,entry);
      }).then(
        ()=>{complete.add(file);},
        error=>{failed.add(file);loads.delete(file);throw error;}
      );
      loads.set(file,entry);
    } else if (!background && entry.background) {
      entry.background=false;
      entry.script.fetchPriority='auto';
    }
    return entry.promise;
  }
  let warmTicket=0, warmTimer, warming=false;
  function stopWarmup() {
    ++warmTicket;
    clearTimeout(warmTimer);
  }
  function warmAdjacent(y,direction) {
    stopWarmup();
    const connection=window.navigator?.connection;
    if (warming || connection?.saveData || ['2g','slow-2g'].includes(connection?.effectiveType) || Math.abs(direction)!==1) return;
    const range=ranges.find(([from,to])=>from<=y && y<=to);
    if (!range) return;
    const edge=range[direction>0 ? 1 : 0];
    if (Math.abs(edge-y)>2) return;
    const files=filesFor(edge+direction || direction).filter(file=>!loads.has(file));
    if (!files.length || edge+direction>ranges.at(-1)[1]) return;
    const ticket=warmTicket;
    function run() {
      if (ticket!==warmTicket || document.visibilityState==='hidden') return;
      warming=true;
      Promise.allSettled(files.map(file=>load(file,true))).then(()=>{warming=false;});
    }
    warmTimer=setTimeout(()=>{
      if (window.requestIdleCallback) window.requestIdleCallback(run,{timeout:800});
      else run();
    },120);
  }
  const online=window.ATLAS_ONLINE={
    year,
    hasYear:y=>filesFor(y).every(file=>complete.has(file)),
    loadYear(y) {stopWarmup();return Promise.all(filesFor(y).map(file=>load(file)));},
    warmAdjacent,
    loadChannels:()=>load(channels),
    loadModernPlaces:()=>load(modernPlaces),
    start() {
      const $=id=>document.getElementById(id);
      const controls=document.querySelectorAll('[data-atlas-control]');
      controls.forEach(el=>{el.inert=true;});
      $('year').textContent=String(Math.abs(year));
      $('prefix').textContent=year<0?'公元前':'公元';
      $('eraName').textContent=year< -10000?'史前':(year<0?'前':'')+Math.ceil(Math.abs(year)/100)+' 世纪';
      $('timeOpen').setAttribute('aria-valuenow',String(year));
      $('timeOpen').setAttribute('aria-valuetext',$('prefix').textContent+Math.abs(year)+'年');
      const areas=window.WORLD_NAVIGATION.areas;
      const viewName=params.get('view');
      const box=$('loadState'),message=$('loadMessage'),retry=$('retryLoad');
      const globe=online.globe=window.createAtlasGlobe({
        canvas:$('earth'),overlay:$('overlay'),home:areas.world.camera,
        previewTexture:$('terrainPreview'),deferTextureUpgrades:true,
        texture:'./assets/geo/globe/earth.webp',detailTexture:'./assets/geo/globe/earth-asia.webp',
        avifTextures:{world:'./assets/geo/globe/earth.avif',detail:'./assets/geo/globe/earth-asia.avif'},
        detailBounds:[75,15,135,55],
        onMove(view) {
          if (!view.ready) return;
          box.style.top='auto';box.style.bottom='8px';box.style.transform='translateX(-50%)';
        }
      });
      if (viewName && Object.hasOwn(areas,viewName)) globe.focus(...areas[viewName].camera,false);
      async function activate() {
        message.textContent='正在载入当年疆域…';
        retry.hidden=true;
        const slow=setTimeout(()=>{
          message.textContent='当年疆域仍在下载，可先转动地球。';retry.textContent='重新连接';
          retry.onclick=()=>location.reload();retry.hidden=false;
        },20000);
        try {
          await load(app);
          await online.loadYear(year);
        } catch {
          message.textContent='当年疆域下载中断。';retry.textContent='重试下载';
          retry.onclick=activate;retry.hidden=false;
          return;
        } finally {
          clearTimeout(slow);
        }
        online.startInterface();
        controls.forEach(el=>{el.inert=false;});
        requestAnimationFrame(()=>requestAnimationFrame(()=>globe.startTextureUpgrades()));
      }
      activate();
    }
  };
})();
