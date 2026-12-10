(()=>{
'use strict';
const $=id=>document.getElementById(id);
const {frames,eras,atYear,firstYear,lastYear}=window.GLOBE_HISTORY;
const nameOf=f=>f.eraName||eras.find(e=>e.id===f.era)?.name||'';
const exactYear=y=>(y<0?'公元前':'公元')+Math.abs(y)+'年';
const yearRange=(from,to)=>from===to?exactYear(from):exactYear(from)+'至'+exactYear(to);
const layers={regions:true,places:true,rivers:true,terrain:true};
const stations={world:[102,33,1],china:[106,34,2.8],yellow:[110.8,36.7,6.5],sichuan:[105.2,30.4,7]};
const dataSource=(href,label)=>{const a=document.createElement('a');a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener';return a;};
const addLine=(parent,tag,content)=>{const n=document.createElement(tag);n.textContent=content;parent.append(n);return n;};
let frame,globe,previousView,activeView='world',picked=null;
const regionPanel=window.createRegionPanel({
  highlight:region=>globe.setSelectedRegion(region),
  enableRegions:()=>document.querySelector('[data-layer="regions"]').click(),
});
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
  if(kind==='region'){hideHit();regionPanel.select(item);return;}
  const lon=Number.isFinite(item.lon)?item.lon:p.lon,lat=Number.isFinite(item.lat)?item.lat:p.lat;
  const anchored=Number.isFinite(lon)&&Number.isFinite(lat);
  const coord=anchored?Math.abs(lat).toFixed(2)+'°'+(lat>=0?'N':'S')+'  '+Math.abs(lon).toFixed(2)+'°'+(lon>=0?'E':'W'):'';
  const sample=anchored&&window.globeElevation?window.globeElevation(lon,lat):null;
  const name=kind==='surface'?'地表位置':p.name||item.name||item.properties?.name;
  if(!name){hideHit();return;}
  const type=kind==='place'?item.kind:kind==='region'?'政权疆域':kind==='river'?'河流':kind==='surface'?'自然地理':(item.kind||'地貌');
  const owners=kind==='place' && item.capitalOf ? item.capitalOf.split('／') : [];
  const owner=owners.find(name=>frame.regions.some(r=>r.name===name))||owners[0];
  $('hitType').textContent=owner ? owner+' · '+type : type||'地名';
  $('hitName').textContent=name;
  let description=coord;
  if(kind==='place'){
    description=item.modern?'今 · '+item.modern:'';
    if(frame.placeReferenceYear!=null&&frame.placeReferenceYear!==frame.year)description+=' · 地名据'+exactYear(frame.placeReferenceYear);
  }
  $('hitSecondary').textContent=description;
  if(kind==='place'){
    const url=item.sourceUrl||frame.placeSourceUrl;
    if(url){
      $('hitSecondary').append(document.createElement('br'),dataSource(url,item.source||frame.placeSource||'地名依据'));
    }
  }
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
const yearControl=$('timeOpen');
const yearDial=window.createYearDial(yearControl,{min:firstYear,max:lastYear});
const yearLink=new URL(location.href);
let shareTimer;
function applyYear(y){
  if(frame?.year===y)return;
  const showYearInLink=!!frame || yearLink.searchParams.has('year');
  frame=atYear(y);
  if(showYearInLink && /^https?:$/.test(yearLink.protocol)){
    clearTimeout(shareTimer);
    shareTimer=setTimeout(()=>{
      if(yearLink.searchParams.get('year')===String(y))return;
      yearLink.searchParams.set('year',String(y));
      window.history.replaceState(window.history.state,'',yearLink.href);
    },400);
  }
  hideHit();
  $('eraName').textContent=nameOf(frame);
  yearDial.setYear(y);
  yearControl.setAttribute('aria-valuenow',String(y));
  yearControl.setAttribute('aria-valuetext',exactYear(y));
  const datedRange=y>420 && frame.boundaryFrom<frame.boundaryTo;
  $('timeNote').textContent=datedRange ? '概略疆域 · '+frame.boundaryFrom+'–'+frame.boundaryTo+' 年' : frame.coverageLabel||'';
  $('timeNote').hidden=!frame.coverageLabel;
  $('previous').disabled=y===firstYear;
  $('next').disabled=y===lastYear;
  globe.setFrame(frame);
  regionPanel.setFrame(frame);
}
function stepYear(direction){
  let target=frame.year+direction;
  if(target===0)target=direction;
  if(target>=firstYear&&target<=lastYear)applyYear(target);
}
const btn=(tag='button')=>document.createElement(tag);
for(const [key,icon,text] of [['regions','region','历史疆域'],['places','place','当时地名'],['rivers','river','主要河流'],['terrain','mountain','地貌名称']]){
  const b=btn();b.type='button';b.className='layer';b.dataset.layer=key;b.setAttribute('aria-pressed','true');b.innerHTML='<svg aria-hidden="true"><use href="#i-'+icon+'"/></svg>';b.append(document.createTextNode(text));
  b.onclick=()=>{layers[key]=!layers[key];b.setAttribute('aria-pressed',String(layers[key]));hideHit();globe.setLayers(layers);if(key==='regions')regionPanel.setEnabled(layers.regions);};
  $('layers').append(b);
}
addEventListener('resize',()=>{if(picked)positionHit();});
$('mobileSettings').onclick=()=>$('layersDialog').showModal();
const milestones=window.ATLAS_MILESTONES;
function renderYearList(group){
  for(const button of $('timeGroups').children){
    button.setAttribute('aria-pressed',String(button.dataset.group===group));
  }
  const list=$('timeList');
  list.replaceChildren();
  for(const milestone of milestones.filter(item=>item.group===group)){
    const row=btn();
    row.type='button';
    row.className='milestoneRow';
    row.dataset.year=String(milestone.year);
    if(milestone.year===frame.year)row.setAttribute('aria-current','date');
    const date=addLine(row,'span','');
    date.className='milestoneDate';
    addLine(date,'small',milestone.year<0?'公元前':'公元');
    addLine(date,'b',String(Math.abs(milestone.year)));
    const copy=addLine(row,'span','');
    copy.className='milestoneCopy';
    addLine(copy,'strong',milestone.title);
    addLine(copy,'span',milestone.detail);
    const arrow=addLine(row,'span','›');
    arrow.className='milestoneArrow';arrow.setAttribute('aria-hidden','true');
    row.onclick=()=>{$('timeDialog').close();applyYear(milestone.year);yearControl.focus({preventScroll:true});};
    list.append(row);
  }
  list.scrollTop=0;
}
for(const group of new Set(milestones.map(item=>item.group))){
  const button=btn();
  button.type='button';button.textContent=group;button.dataset.group=group;
  button.setAttribute('aria-controls','timeList');
  button.onclick=()=>renderYearList(group);
  $('timeGroups').append(button);
}
function openTime(){
  const recent=milestones.filter(item=>item.year<=frame.year).at(-1)||milestones[0];
  const era=eras.find(item=>item.id===frame.era);
  renderYearList(recent.year===frame.year ? recent.group : (era?.group||recent.group));
  const input=$('timeInput');
  input.value=frame.year<0?'前'+Math.abs(frame.year):String(frame.year);
  $('timeError').hidden=true;
  $('timeDialog').showModal();
  if(matchMedia('(pointer:coarse)').matches)$('timeTitle').focus({preventScroll:true});
  else {input.focus();input.select();}
}
$('indexOpen').onclick=openTime;
$('previous').onclick=()=>{yearControl.focus();stepYear(-1);};
$('next').onclick=()=>{yearControl.focus();stepYear(1);};
yearControl.addEventListener('click',()=>yearControl.focus());
let drag=null;
yearControl.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'||!e.isPrimary)return;
  drag={id:e.pointerId,y:e.clientY};yearControl.focus({preventScroll:true});
  yearControl.setPointerCapture(e.pointerId);
});
yearControl.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const step=Math.trunc((drag.y-e.clientY)/26);
  if(!step)return;
  drag.y-=step*26;
  for(let i=0;i<Math.abs(step);i++)stepYear(Math.sign(step));
});
yearControl.addEventListener('lostpointercapture',()=>{drag=null;});
yearControl.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  switch(e.key){
    case 'ArrowRight':case 'ArrowUp':stepYear(1);break;
    case 'ArrowLeft':case 'ArrowDown':stepYear(-1);break;
    case 'Home':applyYear(firstYear);break;
    case 'End':applyYear(lastYear);break;
    case 'Enter':openTime();break;
    default:return;
  }
  e.preventDefault();
});
let wheelDistance=0,lastWheel=0,lastStep=0,wheelDirection=0;
yearControl.addEventListener('blur',()=>{wheelDistance=0;wheelDirection=0;});
yearControl.closest('.time').addEventListener('wheel',e=>{
  if(document.activeElement!==yearControl||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  e.preventDefault();
  const direction=e.deltaY>0?1:-1;
  const distance=Math.abs(e.deltaY),now=performance.now();
  // A mouse wheel notch has a line/page delta or a large, quantized pixel delta.
  if(e.deltaMode!==0||(distance>=80&&distance%20===0)){
    wheelDirection=0;stepYear(direction);return;
  }
  if(direction!==wheelDirection||now-lastWheel>180){wheelDistance=0;lastStep=0;}
  lastWheel=now;wheelDirection=direction;wheelDistance+=distance;
  if(wheelDistance>=(lastStep?72:12)&&(!lastStep||now-lastStep>=100)){
    stepYear(direction);lastStep=now;wheelDistance=0;
  }
},{passive:false});
$('timeForm').onsubmit=e=>{
  e.preventDefault();
  const v=$('timeInput').value.trim().replace(/\s/g,'').replace(/^公元前|^前|^[−－]/,'-').replace(/^公元/,'').replace(/年$/,'');
  const y=Number(v);
  if(!/^-?\d+$/.test(v)||!Number.isSafeInteger(y)||y===0||y<firstYear||y>lastYear){$('timeError').textContent='请输入公元前170万年至'+exactYear(lastYear)+'间的年份。纪年没有零年。';$('timeError').hidden=false;return;}
  $('timeDialog').close();applyYear(y);yearControl.focus();
};
function placeList(){
  const out=$('results'),q=$('searchInput').value.trim(),seen=new Set();out.replaceChildren();
  const maps=q?[frame,...frames.filter(f=>f.year!==frame.year)]:[frame];
  for(const f of maps){
    for(const p of f.places){
      if(q&&!(p.name+(p.modern||'')).includes(q))continue;
      const uniq=f.era+'|'+p.name+'|'+p.modern;if(seen.has(uniq))continue;seen.add(uniq);
      const b=btn();b.type='button';b.className='list-row';addLine(b,'strong',p.name);addLine(b,'span',p.modern||p.kind);addLine(b,'small',exactYear(f.year));
      b.onclick=()=>{
        $('searchDialog').close();applyYear(f.year);
        const place=frame.places.find(point=>point.name===p.name&&point.lon===p.lon&&point.lat===p.lat);
        if(!place)return;
        if(!layers.places){layers.places=true;document.querySelector('[data-layer=places]').setAttribute('aria-pressed','true');globe.setLayers(layers);}
        markView(null);globe.focus(place.lon,place.lat,Math.max(4,Math.min(8,globe.getView().zoom)),false);
        globe.select(place,'place');
        const loc=globe.project(place.lon,place.lat);showPick({type:'place',item:place,name:place.name,x:loc.x,y:loc.y});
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
  addLine(el,'h3',nameOf(frame)+' · '+exactYear(frame.year));
  const turningPoint=milestones.find(item=>item.year===frame.year);
  if(turningPoint){
    const line=addLine(el,'p',turningPoint.title+'。'+turningPoint.detail+' ');
    line.append(dataSource(turningPoint.sourceUrl,turningPoint.source));
  }
  if(frame.coverageLabel)addLine(el,'p',frame.coverageLabel);
  if(Number.isInteger(frame.boundaryFrom)&&Number.isInteger(frame.boundaryTo)){
    addLine(el,'p','本图所用分期资料的适用期为'+yearRange(frame.boundaryFrom,frame.boundaryTo)+'。');
  }else if(frame.regions.some(region=>Number.isInteger(region.from))){
    addLine(el,'p','各政权的图源适用期不同，点击其疆域可查看起止年份。');
  }
  if(frame.note)addLine(el,'p',frame.note);
  if(frame.boundarySourceUrl){
    const p=addLine(el,'p','疆域图层 ');
    p.append(dataSource(frame.boundarySourceUrl,frame.boundarySource||'疆域资料'));
    if(frame.boundaryLicenseUrl)p.append(dataSource(frame.boundaryLicenseUrl,frame.boundaryLicense||'资料许可'));
  }
  for(const entry of frame.additionalBoundarySources||[]){
    const p=addLine(el,'p','补充图层 ');
    p.append(dataSource(entry.sourceUrl,entry.source),dataSource(entry.licenseUrl,entry.license));
  }
  if(frame.sourceUrl&&frame.sourceUrl!==frame.boundarySourceUrl&&frame.sourceUrl!==frame.placeSourceUrl){const p=addLine(el,'p','本年参考 ');p.append(dataSource(frame.sourceUrl,frame.source||'资料来源'));}
  if(frame.placeSourceUrl){const p=addLine(el,'p','地名依据 ');p.append(dataSource(frame.placeSourceUrl,frame.placeSource||'地名资料'));}
  addLine(el,'p','按年末选取历史疆域。图源的有效区间可能跨越多年，边界为概略重建。史前遗址沿用现代考古名称。');
  $('aboutDialog').showModal();
}
$('aboutOpen').onclick=about;
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
$('hitClose').onclick=hideHit;
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>goView(b.dataset.view);
$('zoomIn').onclick=()=>{hideHit();markView(null);globe.zoomBy(1.45);};$('zoomOut').onclick=()=>{hideHit();markView(null);globe.zoomBy(1/1.45);};
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'){if(picked)hideHit();else if(regionPanel.selected||$('regionPanel').classList.contains('openCompact'))regionPanel.close();}if(e.key==='/'){e.preventDefault();openSearch();}});
$('retryLoad').onclick=()=>window.location.reload();
globe=window.createAtlasGlobe({
  canvas:$('earth'),overlay:$('overlay'),
  texture:'./assets/geo/globe/earth.webp',detailTexture:'./assets/geo/globe/earth-asia.webp',
  detailBounds:[75,15,135,55],frames,rivers:window.GLOBE_RIVERS,
  lakes:window.GLOBE_LAKES,terrainLabels:window.GLOBE_TERRAIN,onPick:showPick,onMove:move
});
const requestedYear=yearLink.searchParams.get('year');
const initialYear=Number(requestedYear);
applyYear(/^-?\d+$/.test(requestedYear||'')&&initialYear!==0&&initialYear>=firstYear&&initialYear<=lastYear ? initialYear : 250);
if(globe.getView().ready)$('loadState').hidden=true;
})();
