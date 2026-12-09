(() => {
  const $ = id => document.getElementById(id);
  const paths = {search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',focus:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/><circle cx="12" cy="12" r="2"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',book:'<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v15"/>',chronicle:'<path d="M6 3h12v16l-6-3-6 3zM9 7h6m-6 3h6"/>',timeline:'<path d="M2 12h20M5 7v10m7-14v18m7-14v10"/>',down:'<path d="m5 9 7 7 7-7"/>',prev:'<path d="M6 5v14m12-14-8 7 8 7z"/>',next:'<path d="M18 5v14M6 5l8 7-8 7z"/>',play:'<path d="m8 5 10 7-10 7z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-11v1"/>',edit:'<path d="m4 17-1 4 4-1L20 7l-3-3z"/>'};
  const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[k]||'')+'</svg>';
  function icons(scope=document){for(const n of scope.querySelectorAll('i[data-icon]'))n.innerHTML=svg(n.dataset.icon)}
  icons();const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl=url=>/^https?:\/\//.test(url||'')?e(url):'#';
  const fmt=y=>Math.abs(y)>=10000?(y<0?'公元前':'公元')+(Math.abs(y)/10000).toLocaleString('zh-CN',{maximumFractionDigits:3})+'万年':(y<0?'公元前':'公元')+Math.abs(y)+'年';
  const displayYear=y=>y<=-10000?'距今约'+(Math.abs(y)/10000)+'万年':fmt(y);
  const {eras,frames:raw}=window.ATLAS;const base260=raw.find(f=>f.year===-260);
  const conquestYears=[...new Set(window.UNIFICATION.map(v=>v.year))].map(year=>{
    const entries=window.UNIFICATION.filter(v=>v.year===year),first=entries[0];
    return {year,era:year===-221?'qin':'warring',title:entries.map(v=>v.title).join('、'),description:entries.map(v=>v.note).join(''),source:first.source,sourceUrl:first.url,
      note:'虚线是前260年七国疆域的地理参照。当年标点据史籍定位，尚未复原该年的实际控制线。',referenceRegions:base260.regions,regions:[],
      places:entries.map(v=>({name:v.place,modern:v.modern,lon:v.lon,lat:v.lat,kind:'事件地点',note:v.note})),
      events:[{year,text:'年末仍存的主要政权有'+first.remaining.join('、')+'。'}]};
  });
  const frames=[...raw,...conquestYears].sort((a,b)=>a.year-b.year);
  const eraOf=f=>eras.find(a=>a.id===f.era);
  const grouped={paleolithic:'旧石器',neolithic:'新石器',xia:'夏',shang:'商',zhou:'西周',spring:'春秋',warring:'战国',qin:'秦楚',contention:'秦楚',westernhan:'两汉',xin:'两汉',easternhan:'两汉',three:'三国',westernjin:'西晋',easternjin:'东晋'};
  const groups=[];for(const [i,f] of frames.entries()){const name=grouped[f.era]||eraOf(f)?.name||f.era;if(groups.at(-1)?.name!==name)groups.push({name,ids:[]});groups.at(-1).ids.push(i)}
  const positions=[];groups.forEach((g,gi)=>g.ids.forEach((idx,j)=>{positions[idx]=(gi+(j+.5)/g.ids.length)/groups.length*100}));
  let idx=frames.findIndex(f=>f.year===-260);if(idx<0)idx=0;
  let queryYear=frames[idx].year, timer=null, atlasMap, currentObject=null, objects=[];
  fetch('assets/objects/collection.json').then(r=>r.json()).then(v=>{objects=v;showObject()}).catch(()=>{});
  const frame=()=>frames[idx];
  function showObject(){
    const f=frame(),code=f.era==='warring'?'warring-mirror':f.era==='shang'?'shang-gong':f.era==='neolithic'&&f.year>=-3400&&f.year<=-2100?'liangzhu-cong':f.era==='easternhan'?'han-hu':null;
    currentObject=objects.find(o=>o.file.startsWith(code||'__'));$('artifact').hidden=!currentObject;if(!currentObject)return;
    const mirror=code==='warring-mirror';const img=$('artifactImg');img.src='assets/objects/'+(mirror?'mirror-banner.webp':currentObject.file);img.alt=currentObject.title+'，'+currentObject.credit;
    $('artifact').classList.toggle('banner',mirror);$('artifactName').textContent=mirror?'战国 · '+currentObject.credit:currentObject.title;
  }
  function buildRail(){
    const marks=$('eraMarks'),buttons=$('eraButtons');groups.forEach((g,i)=>{const m=document.createElement('i');m.style.left=(100*i/groups.length)+'%';marks.append(m);const b=document.createElement('button');b.className='era-button';b.textContent=g.name;const tick=document.createElement('small');const y=eraOf(frames[g.ids[0]])?.start??frames[g.ids[0]].year;tick.textContent=(y<=-10000?'约'+Math.abs(y)/10000+'万年前':(y<0?'前':'')+Math.abs(y));b.append(tick);b.style.left=(100*(i+.5)/groups.length)+'%';b.onclick=()=>{stop();const pref=g.ids.find(j=>frames[j].year===(g.name==='秦楚'?-210:-260));change(pref??g.ids[0],true)};buttons.append(b)});
    const r=$('yearRange');r.max=String((groups.length)*1000);r.oninput=()=>{stop();const p=100*r.value/r.max;const n=positions.reduce((best,pos,i)=>Math.abs(pos-p)<Math.abs(positions[best]-p)?i:best,0);change(n,false)};
    r.onkeydown=ev=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(ev.key)){ev.preventDefault();stop();change(ev.key==='Home'?0:ev.key==='End'?frames.length-1:idx+(ev.key==='ArrowRight'?1:-1),true)}};
  }
  function syncRail(reveal){
    const g=groups.find(g=>g.ids.includes(idx));[...$('eraButtons').children].forEach((el,i)=>{const active=groups[i]===g;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
    const p=positions[idx];$('yearRange').value=Math.round(p/100*$('yearRange').max);$('yearRange').setAttribute('aria-valuetext',fmt(frame().year));$('datePin').style.left=p+'%';
    if(reveal&&$('railScroll').scrollWidth>$('railScroll').clientWidth)$('railScroll').scrollLeft=$('rail').offsetWidth*p/100-$('railScroll').clientWidth/2;
  }
  function change(next,fit=false,year){
    idx=Math.max(0,Math.min(frames.length-1,next));const f=frame(),era=eraOf(f);queryYear=year??f.year;
    $('frameTitle').textContent=f.year===-260?'战国七雄':f.title;$('frameTitle').classList.toggle('long',$('frameTitle').textContent.length>5);
    $('eraDates').textContent=(era?.name||'')+'　·　'+(f.year===420?'公元420年 · 代晋前':displayYear(f.year));
    $('description').textContent=f.description;$('events').innerHTML=(f.events||[]).map(ev=>'<li><time>'+e(typeof ev.year==='number'?displayYear(ev.year):ev.year)+'</time>'+e(ev.text)+'</li>').join('');
    $('events').parentElement.hidden=!f.events?.length;
    $('dateBtn').innerHTML=e(displayYear(queryYear))+' <i data-icon="edit">'+svg('edit')+'</i>';
    $('placePopup').hidden=true;document.querySelector('.side-scroll').scrollTop=0;
    $('prev').disabled=idx===0;$('next').disabled=idx===frames.length-1;
    const coverage=$('coverageLabel');coverage.hidden=queryYear===f.year&&!f.referenceRegions;coverage.textContent=(queryYear!==f.year?'所示断面 · '+fmt(f.year)+'　':'')+(f.referenceRegions?'虚线参照 · 公元前260年':'');
    showObject();atlasMap.setFrame(f,fit);renderLegend();syncRail(fit);
  }
  function renderLegend(){const f=frame(),fl=atlasMap.flags,spans=[];if(fl.places){if(f.places.some(p=>/都|京师/.test(p.kind)))spans.push('<span><b class="lg-cap"></b>都城</span>');for(const [kind,cls] of [['遗址','lg-dig'],['城邑','lg-place'],['战场','lg-field'],['事件地点','lg-field']])if(f.places.some(p=>p.kind===kind))spans.push('<span><b class="'+cls+'"></b>'+kind+'</span>')}
    if(fl.regions&&f.regions.length)spans.push('<span><b class="lg-region"></b>疆域示意</span>');
    if(fl.rivers)spans.push('<span><b class="lg-water"></b>今河道</span>');$('legend').innerHTML=spans.join('');$('legend').hidden=!spans.length;
  }
  function enclosed(p,r){
    const inside=ring=>{let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [x,y]=ring[i],[a,b]=ring[j];if((y>p.lat)!==(b>p.lat)&&p.lon<(a-x)*(p.lat-y)/(b-y)+x)hit=!hit}return hit};
    const g=r.geometry||{type:'Polygon',coordinates:[r.ring||[]]};return (g.type==='Polygon'?[g.coordinates]:g.coordinates).some(rings=>inside(rings[0])&&!rings.slice(1).some(inside));
  }
  function showPick(kind,item){if(!item)return;const isP=kind==='place',f=frame();const popup=$('placePopup');popup.innerHTML='<button class="icon-btn" aria-label="关闭地点详情">'+svg('close')+'</button><small>'+e(displayYear(f.year))+' · '+e(isP?item.kind:'政权')+'</small><h3>'+e(item.name)+'</h3>'+(isP&&item.modern?'<p>今址 · '+e(item.modern)+'</p>':'')+'<p>'+e(isP?item.note:(item.note||f.note||'疆域为近似复原。'))+'</p>';popup.querySelector('button').onclick=()=>popup.hidden=true;if(!isP){const group=document.createElement('div');group.className='place-chips';for(const p of f.places.filter(p=>enclosed(p,item))){const btn=document.createElement('button');btn.textContent=p.name;btn.onclick=()=>{atlasMap.fly(p.lon,p.lat);showPick('place',p)};group.append(btn)}popup.append(group)}popup.hidden=false}
  function dialog(title,body,context='中国历史地图集'){
    stop();$('layersPanel').hidden=true;$('layersBtn').setAttribute('aria-expanded','false');$('modalTitle').textContent=title;$('modalOverline').textContent=context;$('modalContent').innerHTML=body;if(!$('dialog').open)$('dialog').showModal();
  }
  function sources(){const f=frame();dialog('制图与资料','<p><b>'+e(f.title)+' · '+e(fmt(f.year))+'</b></p><p>'+e(f.note)+'</p><p><a target="_blank" rel="noopener noreferrer" href="'+safeUrl(f.sourceUrl)+'">'+e(f.source||'断面资料')+'</a></p><hr><p>前260年七雄疆域据 <a href="https://commons.wikimedia.org/wiki/File:EN-WarringStatesAll260BCE.jpg" target="_blank" rel="noopener">Philg88 原图</a>配准、矢量化及简化；改编疆域沿用 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>。</p><p>其他疆域据 <a target="_blank" rel="noopener" href="https://github.com/Seshat-Global-History-Databank/cliopatria">Seshat Cliopatria</a>（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>），经筛选、简化、汉化及局部校订。边界表示大致范围。史前断面按考古遗址定位。</p><p>地形、海岸与可选河道据 <a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/">Natural Earth</a>，水系与岸线取现代地理作参照。</p><p>交互引擎使用 <a target="_blank" rel="noopener" href="https://maplibre.org/">MapLibre GL JS</a>。馆藏照片的断代、授权与原始记录可在对应时代的图片说明中查看。</p>','资料来源')}
  function search(inFrame){dialog(inFrame?'本期地名索引':'搜索古今地名','<input id="q" class="field" type="search" aria-label="古名或今日地名" placeholder="输入古名或今日地名"><div id="results" class="result-list"></div>',inFrame?frame().title+' · '+fmt(frame().year):'全时段检索');
    function results(){const q=$('q').value.trim().toLowerCase(),list=$('results');list.replaceChildren();const seen=new Set();let found=0;const order=[idx,...frames.map((_,i)=>i).filter(i=>i!==idx)];for(const j of inFrame?[idx]:order){for(const p of frames[j].places){if(q&&!(p.name+' '+p.modern).toLowerCase().includes(q))continue;const k=p.name+'|'+p.modern+'|'+frames[j].era;if(seen.has(k))continue;seen.add(k);const b=document.createElement('button');b.innerHTML='<b>'+e(p.name)+'</b><small>'+e(p.modern)+'</small><small class="right">'+e(inFrame?p.kind:fmt(frames[j].year))+'</small>';b.onclick=()=>{$('dialog').close();change(j);atlasMap.fly(p.lon,p.lat);showPick('place',p)};list.append(b);if(++found>=70)return}}if(!found)list.innerHTML='<p>没有找到匹配的已收录地名。</p>'}
    $('q').oninput=results;results();$('q').focus()}
  function yearDialog(){dialog('前往年份','<form id="dateForm"><input id="year" class="field" type="number" required step="1" aria-label="年份" value="'+queryYear+'"><p>公元前请输入负数，如 −260。当前收录 '+frames.length+' 个历史断面；查询年份缺少独立图幅时，地图会标出参考年份。</p><p id="dateError" role="alert"></p><button class="apply" type="submit">查看此年</button></form><div class="date-directory"><label for="frameIndex">或选择已收录的图幅</label><select id="frameIndex" class="field"></select></div>','年代查询');const select=$('frameIndex');frames.forEach((f,j)=>{const o=new Option(displayYear(f.year)+'　'+f.title,j);o.selected=j===idx;select.add(o)});select.onchange=()=>{$('dialog').close();change(Number(select.value),true)};$('dateForm').onsubmit=ev=>{ev.preventDefault();const y=Number($('year').value);const first=Math.min(eras[0].start,frames[0].year);if(!Number.isInteger(y)||!y||y<first||y>420){$('dateError').textContent='请输入 '+fmt(first)+' 至公元420年之间的整数年份，纪年没有零年。';return}const era=eras.find(a=>y>=a.start&&y<=a.end);let candidates=frames.map((f,j)=>j).filter(j=>!era||frames[j].era===era.id);if(!candidates.length)candidates=frames.map((_,j)=>j);const best=candidates.reduce((a,b)=>Math.abs(frames[b].year-y)<Math.abs(frames[a].year-y)?b:a);$('dialog').close();change(best,true,y)};$('year').focus();$('year').select()}
  function stop(){clearInterval(timer);timer=null;$('play').innerHTML=svg('play');$('play').setAttribute('aria-label','播放时间轴');$('play').title='播放时间轴'}
  const badge=document.createElement('span');badge.id='coverageLabel';badge.hidden=true;badge.className='coverage';$('layersBtn').after(badge);
  atlasMap=createAtlasMap(showPick);buildRail();change(idx,true);
  $('zoomIn').onclick=()=>atlasMap.setZoom(.7);$('zoomOut').onclick=()=>atlasMap.setZoom(-.7);$('homeMap').onclick=()=>atlasMap.home();
  $('prev').onclick=()=>{stop();change(idx-1,true)};$('next').onclick=()=>{stop();change(idx+1,true)};
  $('play').onclick=()=>{if(timer){stop();return}if(idx===frames.length-1)change(0,true);$('play').innerHTML=svg('pause');$('play').title='暂停时间轴';$('play').setAttribute('aria-label','暂停时间轴');timer=setInterval(()=>{if(idx<frames.length-1)change(idx+1,true);if(idx===frames.length-1)stop()},2300)};
  $('dateBtn').onclick=yearDialog;$('searchBtn').onclick=()=>search(false);$('placesNav').onclick=()=>search(true);$('sourcesNav').onclick=sources;$('sourceSide').onclick=sources;$('mapCredit').onclick=sources;
  $('atlasNav').onclick=()=>{stop();change(idx,true);$('placePopup').hidden=true};
  $('mobileInfo').onclick=()=>{const v=$('details').classList.toggle('expanded');$('mobileInfo').setAttribute('aria-expanded',String(v))};
  $('closeDialog').onclick=()=>$('dialog').close();$('dialog').onclick=ev=>{if(ev.target===$('dialog')){const r=$('dialog').getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)$('dialog').close()}};
  $('artifactInfo').onclick=()=>{const o=currentObject;if(o)dialog(o.title,'<p>'+e(o.date)+'</p><p>'+e(o.credit)+' · 藏品编号 '+e(o.accession)+'</p><p>'+e(o.rights)+' · 版面使用局部裁切。</p><p><a target="_blank" rel="noopener" href="'+safeUrl(o.url)+'">查看博物馆藏品记录</a></p>','馆藏选件')};
  $('layersBtn').onclick=()=>{const panel=$('layersPanel');panel.hidden=!panel.hidden;$('layersBtn').setAttribute('aria-expanded',String(!panel.hidden))};
  for(const [key,label] of Object.entries({regions:'政权疆域',places:'关键地名',modern:'地名显示今址',rivers:'现代水系参照'})) {const row=document.createElement('label');row.className='switch-row';row.textContent=label;const check=document.createElement('input');check.type='checkbox';check.checked=atlasMap.flags[key];check.onchange=()=>{atlasMap.toggle(key,check.checked);renderLegend()};row.append(check);$('switches').append(row)}
  document.addEventListener('click',ev=>{if(!ev.target.closest('.map-toolbar')){$('layersPanel').hidden=true;$('layersBtn').setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',ev=>{if(ev.key==='/'&&!$('dialog').open&&!/INPUT|TEXTAREA/.test(ev.target.tagName)){ev.preventDefault();search(false)}if(ev.key==='Escape'){$('placePopup').hidden=true;$('layersPanel').hidden=true;$('layersBtn').setAttribute('aria-expanded','false')}});
})();
