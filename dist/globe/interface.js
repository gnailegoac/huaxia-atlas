(()=>{
'use strict';
const $=id=>document.getElementById(id);
const {frames,eras}=window.GLOBE_HISTORY;
const byYear=y=>frames.find(f=>f.year===y);
const nameOf=f=>eras.find(e=>e.id===f.era)?.name||'';
const early=y=>y<=-30000;
const exactYear=y=>(y<0?'公元前':'公元')+Math.abs(y)+'年';
const displayYear=y=>early(y)?'距今约'+(Math.abs(y)/10000)+'万年':exactYear(y);
const periodLabel=(f,y)=>early(y)&&y===f.year?displayYear(y):exactYear(y);
const layers={regions:true,places:true,rivers:true,terrain:true};
const stations={world:[102,33,1],china:[106,34,2.8],yellow:[110.8,36.7,6.5],sichuan:[105.2,30.4,7]};
const dataSource=(href,label)=>{const a=document.createElement('a');a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener';return a;};
const addLine=(parent,tag,content)=>{const n=document.createElement(tag);n.textContent=content;parent.append(n);return n;};
let frame=byYear(250),requested=250,globe,previousView,activeView='world',picked=null;
function markView(name){
  activeView=name;
  for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===name));
}
function hideHit(){picked=null;$('hit').hidden=true;}
function positionHit(){
  if(!picked||!globe)return;
  const el=$('hit'),s=$('space'),point=picked.anchor?globe.project(...picked.anchor):picked;
  if(!point||point.visible===false||point.x<0||point.x>s.clientWidth||point.y<0||point.y>s.clientHeight){el.hidden=true;return;}
  el.hidden=false;
  const margin=6;
  const x=point.x+12+el.offsetWidth>s.clientWidth-margin?point.x-el.offsetWidth-10:point.x+12;
  const y=point.y-el.offsetHeight-10<margin?point.y+15:point.y-el.offsetHeight-10;
  el.style.left=Math.max(margin,Math.min(s.clientWidth-el.offsetWidth-margin,x))+'px';
  el.style.top=Math.max(margin,Math.min(s.clientHeight-el.offsetHeight-margin,y))+'px';
}
function showPick(p){
  if(!p){hideHit();return;}
  const item=p.item||{},kind=p.type||p.kind;
  const lon=Number.isFinite(item.lon)?item.lon:p.lon,lat=Number.isFinite(item.lat)?item.lat:p.lat;
  const anchored=Number.isFinite(lon)&&Number.isFinite(lat);
  const coord=anchored?Math.abs(lat).toFixed(2)+'°'+(lat>=0?'N':'S')+'  '+Math.abs(lon).toFixed(2)+'°'+(lon>=0?'E':'W'):'';
  const sample=anchored&&window.globeElevation?window.globeElevation(lon,lat):null;
  const name=kind==='surface'?'地表位置':p.name||item.name||item.properties?.name;
  if(!name){hideHit();return;}
  const type=kind==='place'?item.kind:kind==='region'?'政权疆域':kind==='river'?'河流':kind==='surface'?'自然地理':(item.kind||'地貌');
  $('hitType').textContent=type||'地名';
  $('hitName').textContent=name;
  $('hitSecondary').textContent=kind==='place'?(item.modern?'今 · '+item.modern:''):kind==='region'?displayYear(frame.year)+' · 概略范围':coord;
  const out=$('heightReadout');out.replaceChildren();out.hidden=!sample;
  if(sample){
    addLine(out,'span','地形高程约 '+(Math.round(sample.elevation/10)*10).toLocaleString('zh-CN')+' 米');
    addLine(out,'span','周边约 11 公里高差 '+(Math.round(sample.relief/10)*10).toLocaleString('zh-CN')+' 米');
  }
  const anchor=anchored?[lon,lat]:null;
  picked={x:p.x,y:p.y,anchor};positionHit();
}
function move(v){
  if(!v)return;
  if(v.ready)$('loadState').hidden=true;
  else if($('earth').dataset.error==='texture'){
    $('loadMessage').textContent='地球底图未能载入。';
    $('retryLoad').hidden=false;
  }
  if(previousView&&picked&&!picked.anchor&&(Math.abs(v.lon-previousView.lon)>.01||Math.abs(v.lat-previousView.lat)>.01||Math.abs(v.zoom-previousView.zoom)>.005))hideHit();
  if(picked)positionHit();
  previousView={lon:v.lon,lat:v.lat,zoom:v.zoom};
  if(activeView){
    const p=stations[activeView];
    // Preserve the preset highlight during its camera flight, clear after manual navigation.
    if(p&&performance.now()>viewUntil&&(Math.abs(p[0]-v.lon)>1||Math.abs(p[1]-v.lat)>1||Math.abs(p[2]-v.zoom)>.09))markView(null);
  }
}
let viewUntil=0;
function goView(name){
  hideHit();markView(name);viewUntil=performance.now()+1600;
  const [lon,lat,z]=stations[name];globe.focus(lon,lat,z,true);
}
function applyFrame(f,y=f.year){
  hideHit();frame=f;requested=y;
  const isEarly=early(y)&&y===f.year;
  $('eraName').textContent=nameOf(f);
  $('prefix').textContent=isEarly?'距今约':y<0?'公元前':'公元';
  $('year').textContent=isEarly?Math.abs(y)/10000:Math.abs(y);
  $('suffix').textContent=isEarly?'万年':'年';
  $('timeOpen').classList.toggle('long',String(Math.abs(y)).length>4&&!isEarly);
  $('timeOpen').setAttribute('aria-label',periodLabel(f,y)+'，选择年代');
  const note=y!==f.year?'参考图幅 · '+displayYear(f.year):f.year===420?'东晋末 · 代晋前':!f.regions.length&&f.places.some(p=>p.kind==='遗址')?'点位采用现代考古遗址名':!f.regions.length?'本幅仅收录地名':'';
  $('timeNote').textContent=note;$('timeNote').hidden=!note;
  const i=frames.indexOf(f);$('previous').disabled=i===0;$('next').disabled=i===frames.length-1;
  globe?.setFrame(f);
}
const btn=(tag='button')=>document.createElement(tag);
for(const [key,icon,text] of [['regions','region','历史疆域'],['places','place','当时地名'],['rivers','river','主要河流'],['terrain','mountain','地貌名称']]){
  const b=btn();b.type='button';b.className='layer';b.dataset.layer=key;b.setAttribute('aria-pressed','true');b.innerHTML='<svg aria-hidden="true"><use href="#i-'+icon+'"/></svg>';b.append(document.createTextNode(text));
  b.onclick=()=>{layers[key]=!layers[key];b.setAttribute('aria-pressed',String(layers[key]));hideHit();globe.setLayers(layers);};
  $('layers').append(b);
}
function syncSettings(){
  if(innerWidth<=760||matchMedia('(max-height:510px) and (orientation:landscape)').matches)$('mobileSettingsSlot').append($('settings'));
  else{if($('layersDialog').open)$('layersDialog').close();$('railSettings').append($('settings'));}
}
syncSettings();addEventListener('resize',()=>{syncSettings();if(picked)positionHit();});
$('mobileSettings').onclick=()=>$('layersDialog').showModal();
function renderYearList(){
  $('timeList').replaceChildren();
  for(const f of frames){
    const b=btn();b.type='button';b.className='list-row';b.setAttribute('aria-current',String(frame===f));addLine(b,'strong',displayYear(f.year));addLine(b,'span',nameOf(f));addLine(b,'small',f.places.length+' 处地名');
    b.onclick=()=>{$('timeDialog').close();applyFrame(f);};$('timeList').append(b);
  }
}
function openTime(){
  renderYearList();$('timeInput').value='';$('timeError').hidden=true;$('timeDialog').showModal();$('timeList').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'});$('timeInput').focus();
}
$('timeOpen').onclick=$('indexOpen').onclick=openTime;
$('previous').onclick=()=>{const f=frames[frames.indexOf(frame)-1];if(f)applyFrame(f);};
$('next').onclick=()=>{const f=frames[frames.indexOf(frame)+1];if(f)applyFrame(f);};
$('timeForm').onsubmit=e=>{
  e.preventDefault();
  const v=$('timeInput').value.trim().replace(/\s/g,'').replace(/^公元前|^前|^[−－]/,'-').replace(/^公元/,'').replace(/年$/,'');
  const y=Number(v);
  if(!/^-?\d+$/.test(v)||!Number.isSafeInteger(y)||y===0||y<frames[0].year||y>420){$('timeError').textContent='请输入公元前170万年至公元420年间的年份。纪年没有零年。';$('timeError').hidden=false;return;}
  const era=eras.find(e=>e.start<=y&&y<=e.end),matches=frames.filter(f=>!era||f.era===era.id);
  const use=matches.length?matches:frames;
  const f=use.reduce((a,b)=>Math.abs(b.year-y)<Math.abs(a.year-y)?b:a);
  $('timeDialog').close();applyFrame(f,y);
};
function placeList(){
  const out=$('results'),q=$('searchInput').value.trim(),seen=new Set();out.replaceChildren();
  for(const f of (q?[frame,...frames.filter(x=>x!==frame)]:[frame])){
    for(const p of f.places){
      if(q&&!(p.name+(p.modern||'')).includes(q))continue;
      const uniq=f.era+'|'+p.name+'|'+p.modern;if(seen.has(uniq))continue;seen.add(uniq);
      const b=btn();b.type='button';b.className='list-row';addLine(b,'strong',p.name);addLine(b,'span',p.modern||p.kind);addLine(b,'small',displayYear(f.year));
      b.onclick=()=>{
        $('searchDialog').close();if(f!==frame)applyFrame(f);
        if(!layers.places){layers.places=true;document.querySelector('[data-layer=places]').setAttribute('aria-pressed','true');globe.setLayers(layers);}
        markView(null);globe.focus(p.lon,p.lat,Math.max(4,Math.min(8,globe.getView().zoom)),false);
        globe.select(p,'place');
        const loc=globe.project(p.lon,p.lat);showPick({type:'place',item:p,name:p.name,x:loc.x,y:loc.y});
      };out.append(b);
    }
  }
  if(!seen.size)addLine(out,'p','已收录的地点中没有匹配结果。');
}
function openSearch(){$('searchInput').value='';placeList();$('searchDialog').showModal();$('searchInput').focus();}
$('searchOpen').onclick=openSearch;$('searchInput').oninput=placeList;
function about(){
  const el=$('sources');el.replaceChildren();addLine(el,'h3','自然地理');
  addLine(el,'p','地球底色按海拔分层，地形阴影表现山脊与谷地。河道和地貌名采用现代资料，黄河下游等河段历代曾多次改道。');
  addLine(el,'p','点选中国及周边地表可查现代高程，取最近的 5 角分采样点，四舍五入到十米。周边高差为采样点周围约 11 × 11 公里内最高与最低地形之差。');
  const links=addLine(el,'p','');
  for(const [label,url] of [
    ['Natural Earth 地形','https://www.naturalearthdata.com/downloads/10m-raster-data/10m-cross-blend-hypso/'],
    ['Natural Earth 水系',window.GLOBE_HYDRO_SOURCES.rivers],
    ['Natural Earth 地貌',window.GLOBE_HYDRO_SOURCES.terrain],
    ['NOAA ETOPO 2022','https://www.ncei.noaa.gov/products/etopo-global-relief-model'],
  ])links.append(dataSource(url,label));
  addLine(el,'h3',nameOf(frame)+' · '+displayYear(frame.year));
  addLine(el,'p',frame.note||'历史疆域为概略重建，地点采用代表坐标。');
  if(frame.regions.length){
    const p=addLine(el,'p','疆域图层 ');
    const w=frame.year===-260;p.append(dataSource(w?'https://commons.wikimedia.org/wiki/File:EN-WarringStatesAll260BCE.jpg':'https://github.com/Seshat-Global-History-Databank/cliopatria',w?'Philg88 前260年形势图（配准、矢量化与简化）':'Seshat Cliopatria（筛选、简化与汉化）'),dataSource(w?'https://creativecommons.org/licenses/by-sa/3.0/':'https://creativecommons.org/licenses/by/4.0/',w?'CC BY-SA 3.0':'CC BY 4.0'));}
  if(frame.sourceUrl){const p=addLine(el,'p','本幅参考 ');p.append(dataSource(frame.sourceUrl,frame.source||'资料来源'));}
  addLine(el,'p','本稿收录 '+frames.length+' 幅历史断面。输入其他年份会显示相应年代中最接近的参考图幅。');
  $('aboutDialog').showModal();
}
$('aboutOpen').onclick=about;
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
$('hitClose').onclick=hideHit;
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>goView(b.dataset.view);
$('zoomIn').onclick=()=>{hideHit();markView(null);globe.zoomBy(1.45);};$('zoomOut').onclick=()=>{hideHit();markView(null);globe.zoomBy(1/1.45);};
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape')hideHit();if(e.key==='/'){e.preventDefault();openSearch();}});
$('retryLoad').onclick=()=>window.location.reload();
globe=window.createAtlasGlobe({
  canvas:$('earth'),overlay:$('overlay'),
  texture:'./assets/geo/globe/earth.webp',detailTexture:'./assets/geo/globe/earth-asia.webp',
  detailBounds:[75,15,135,55],frames,rivers:window.GLOBE_RIVERS,
  lakes:window.GLOBE_LAKES,terrainLabels:window.GLOBE_TERRAIN,onPick:showPick,onMove:move
});
applyFrame(frame);if(globe.getView().ready)$('loadState').hidden=true;
})();
