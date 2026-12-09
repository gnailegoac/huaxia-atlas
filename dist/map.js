/* A single geographic view feeds both the WebGL map and the 2D compatibility renderer. */
window.createAtlasMap = function createAtlasMap(onPick) {
  const host = document.getElementById('map'), labels = document.getElementById('labels');
  const terrainCorners = [[67,57],[143,57],[143,12],[67,12]];
  const flags = {regions:true, places:true, modern:false, rivers:true};
  const blank = {type:'FeatureCollection',features:[]};
  let map, canvas, ctx, frame, features = blank, rivers, labelItems = [], raf = 0;
  let focus = [112,34.8], zoom = 4.6, screen = {w:1,h:1}, relief, fitted = false;
  let rendererReady = false;
  const merc = lat => (1 - Math.asinh(Math.tan(Math.max(-80,Math.min(80,lat))*Math.PI/180))/Math.PI)/2;
  const unmerc = y => Math.atan(Math.sinh((1-2*y)*Math.PI))*180/Math.PI;
  const px = () => 512*Math.pow(2,zoom);
  function project(p) {
    if(map) return map.project(p);
    return {x:screen.w/2 + (p[0]-focus[0])*px()/360,y:screen.h/2+(merc(p[1])-merc(focus[1]))*px()};
  }
  function schedule() { if(!raf) raf=requestAnimationFrame(()=>{raf=0;if(canvas) paint();positionLabels()}); }
  function ringsOf(g) { return g.type==='Polygon'?g.coordinates:g.coordinates.flat(); }
  function trace(coords) { coords.forEach((p,i)=>{const q=project(p); if(i)ctx.lineTo(q.x,q.y);else ctx.moveTo(q.x,q.y)}) }
  function paint() {
    ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    ctx.fillStyle='#e7e4d4';ctx.fillRect(0,0,screen.w,screen.h);
    const tl=project(terrainCorners[0]), br=project(terrainCorners[2]);
    if(relief.complete&&relief.naturalWidth)ctx.drawImage(relief,tl.x,tl.y,br.x-tl.x,br.y-tl.y);
    if(flags.regions) for(const f of features.features){ctx.beginPath();ringsOf(f.geometry).forEach(trace);ctx.fillStyle=f.properties.color;if(!frame?.referenceRegions){ctx.globalAlpha=.42;ctx.fill('evenodd')}ctx.setLineDash(frame?.referenceRegions?[3,3]:[]);ctx.globalAlpha=.68;ctx.strokeStyle='#7d765b';ctx.lineWidth=.9;ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;}
    if(rivers&&flags.rivers){ctx.lineWidth=.85;ctx.strokeStyle='#5d879393';ctx.beginPath();for(const f of rivers.features){const g=f.geometry;(g.type==='LineString'?[g.coordinates]:g.coordinates).forEach(trace)}ctx.stroke()}
  }
  function resizeCanvas() {
    screen={w:host.clientWidth,h:host.clientHeight};
    canvas.width=Math.round(screen.w*devicePixelRatio);canvas.height=Math.round(screen.h*devicePixelRatio);schedule();
  }
  function startCanvas() {
    if(canvas)return;
    if(map){map.remove();map=null}
    host.replaceChildren();canvas=document.createElement('canvas');canvas.tabIndex=0;canvas.setAttribute('aria-label','可拖动缩放的历史地图');canvas.style.cssText='width:100%;height:100%;touch-action:none;cursor:grab';host.append(canvas);ctx=canvas.getContext('2d');
    relief = new Image();relief.onload=schedule;relief.src='assets/geo/relief.webp';
    fetch('assets/geo/rivers.geojson').then(r=>r.json()).then(d=>{rivers=d;schedule()}).catch(()=>{});
    const pointers=new Map();let dragged=false;
    const dist=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
    canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);dragged=false};
    canvas.onpointermove=e=>{if(!pointers.has(e.pointerId))return;const p=pointers.get(e.pointerId),d=pointers.size===2?dist():0,dx=e.clientX-p[0],dy=e.clientY-p[1];pointers.set(e.pointerId,[e.clientX,e.clientY]);if(Math.abs(dx)+Math.abs(dy)>1)dragged=true;if(d){zoom=Math.min(10,Math.max(3,zoom+Math.log2(Math.max(1,dist())/Math.max(1,d))))}else{focus=[Math.max(67,Math.min(143,focus[0]-dx*360/px())),Math.max(12,Math.min(57,unmerc(merc(focus[1])-dy/px())))]}schedule()};
    canvas.onpointerup=e=>{pointers.delete(e.pointerId);if(!dragged&&flags.regions&&!frame?.referenceRegions){const b=canvas.getBoundingClientRect();const x=e.clientX-b.left,y=e.clientY-b.top;for(const f of [...features.features].reverse()){const poly=new Path2D();for(const ring of ringsOf(f.geometry)){ring.forEach((p,i)=>{const q=project(p);if(i)poly.lineTo(q.x,q.y);else poly.moveTo(q.x,q.y)});poly.closePath()}ctx.save();ctx.setTransform(1,0,0,1,0,0);const hit=ctx.isPointInPath(poly,x,y,'evenodd');ctx.restore();if(hit){onPick('region',frame.regions[f.properties.index]);break}}}};
    canvas.onpointercancel=e=>pointers.delete(e.pointerId);
    canvas.onwheel=e=>{e.preventDefault();setZoom(-Math.sign(e.deltaY)*.35)};canvas.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
    canvas.onkeydown=e=>{if(e.key==='+'||e.key==='=')setZoom(.6);if(e.key==='-')setZoom(-.6)};
    new ResizeObserver(resizeCanvas).observe(host);resizeCanvas();home();rendererReady=true;host.dataset.renderer='canvas';schedule();
  }
  function webgl() {
    map=new maplibregl.Map({container:host,center:focus,zoom:4.5,minZoom:3,maxZoom:10,maxBounds:[[66,11],[144,58]],attributionControl:false,dragRotate:false,pitchWithRotate:false,touchPitch:false, renderWorldCopies:false,style:{version:8,sources:{
      relief:{type:'image',url:'assets/geo/relief.webp',coordinates:terrainCorners},
      polities:{type:'geojson',data:blank},rivers:{type:'geojson',data:'assets/geo/rivers.geojson'}
    },layers:[{id:'paper',type:'background',paint:{'background-color':'#e7e4d4'}},{id:'terrain',type:'raster',source:'relief',paint:{'raster-fade-duration':0}},
      {id:'states',type:'fill',source:'polities',paint:{'fill-color':['get','color'],'fill-opacity':.42}},
      {id:'borders',type:'line',source:'polities',paint:{'line-color':'#776e51','line-width':1.05,'line-opacity':.68}},
      {id:'water',type:'line',source:'rivers',paint:{'line-color':'#5b8992','line-opacity':.65,'line-width':['interpolate',['linear'],['zoom'],3,.55,6,1.05,9,1.5]}}]}});
    map.touchZoomRotate.disableRotation();map.keyboard.disableRotation();map.on('move',schedule);map.on('resize',schedule);
    map.on('load',()=>{rendererReady=true;host.dataset.renderer='webgl';updateLayers();schedule()});
    map.on('click','states',e=>{if(e.features.length&&!frame?.referenceRegions)onPick('region',frame.regions[Number(e.features[0].properties.index)])});
    map.on('webglcontextlost',()=>setTimeout(startCanvas,0));home();
  }
  function home() {
    const box=frame?.era==='warring'||!frame?[[101,25.4],[123.3,42.3]]:frameBounds();
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    const pad=w<540?21:40,dx=(box[1][0]-box[0][0])/360,dy=merc(box[0][1])-merc(box[1][1]);
    zoom=Math.min(6.8,Math.max(3,Math.log2(Math.min((w-2*pad)/dx,(h-2*pad)/dy)/512)));
    focus=[(box[0][0]+box[1][0])/2,unmerc((merc(box[0][1])+merc(box[1][1]))/2)];
    if(map)map.jumpTo({center:focus,zoom});fitted=true;schedule();
  }
  function frameBounds(){const pts=(frame?.places||[]).map(p=>[p.lon,p.lat]).filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1]));if(pts.length<2)return [[99,24],[125,43]];const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);return [[Math.min(...xs,107)-3,Math.min(...ys,29)-2],[Math.max(...xs,118)+3,Math.max(...ys,38)+2]]}
  function updateLayers(){if(map&&rendererReady){map.getSource('polities')?.setData(features);map.setPaintProperty('states','fill-opacity',frame?.referenceRegions?0:.42);map.setPaintProperty('borders','line-dasharray',frame?.referenceRegions?[3,3]:[1,0]);for(const id of ['states','borders'])map.setLayoutProperty(id,'visibility',flags.regions?'visible':'none');map.setLayoutProperty('water','visibility',flags.rivers?'visible':'none')}schedule()}
  function makeLabels(){
    labels.replaceChildren();labelItems=[];
    const add=(kind,item,coords)=>{const b=document.createElement('button');b.type='button';b.className=kind==='region'?'reg-label':'place-label';b.setAttribute('aria-label',item.name);b.title=item.name;
      if(kind==='region'){b.textContent=item.name}else{const dot=document.createElement('span'),t=document.createElement('span');dot.className='dot '+(/都|京师/.test(item.kind)?'cap':/遗址/.test(item.kind)?'dig':item.kind==='战场'?'field-dot':'');t.className='pl-text';t.textContent=flags.modern&&item.modern?item.modern:item.name;b.append(dot,t)}
      b.onclick=e=>{e.stopPropagation();onPick(kind,item)};labels.append(b);labelItems.push({kind,item,coords,b})
    };
    if(flags.regions)for(const r of frame.regions||[]){if(r.label)add('region',r,r.label)}
    if(flags.places)for(const p of frame.places||[])add('place',p,[p.lon,p.lat]);
    schedule();
  }
  function positionLabels(){
    const w=host.clientWidth,h=host.clientHeight,used=[],z=map?map.getZoom():zoom;
    for(const {kind,item,coords,b} of labelItems){const p=project(coords);let x=p.x,y=p.y;const isRegion=kind==='region',len=(isRegion?item.name:b.lastChild.textContent).length;
      let size=isRegion?(w<540?20:(frame.era==='warring'&&('秦楚燕齐赵').includes(item.name)?34:25)+Math.min(5,(z-4)*2)):14;
      if(isRegion&&len>4)size=18;
      if(isRegion)b.style.fontSize=size+'px';
      const ww=isRegion?len*size*1.17+4:len*14+12,hh=isRegion?size+4:17;
      const collides=q=>used.some(a=>q.l<a.r+2&&q.r>a.l-2&&q.t<a.b+1&&q.b>a.t-1);
      let box={l:isRegion?x-ww/2:x-4,r:isRegion?x+ww/2:x+ww,t:y-hh/2,b:y+hh/2};
      const off=x<-5||x>w+5||y<0||y>h;
      if(!isRegion&&!off&&collides(box)){box={l:x-ww,r:x+4,t:y-hh/2,b:y+hh/2};b.lastChild.style.left='auto';b.lastChild.style.right='calc(100% + 4px)'}else if(!isRegion){b.lastChild.style.left='';b.lastChild.style.right=''}
      const hidden=off||collides(box);b.style.display=hidden?'none':'';if(hidden)continue;used.push(box);b.style.left=x+'px';b.style.top=y+'px';
    }
  }
  function setZoom(delta){if(map)map.easeTo({zoom:map.getZoom()+delta,duration:200});else{zoom=Math.max(3,Math.min(10,zoom+delta));schedule()}}
  try{webgl()}catch{startCanvas()}
  return {flags, setFrame(f,fit=false){frame=f;features={type:'FeatureCollection',features:(f.referenceRegions||f.regions||[]).map((r,i)=>({type:'Feature',properties:{index:i,color:r.color||'#b3aa77'},geometry:r.geometry||(r.ring?.length?{type:'Polygon',coordinates:[r.ring]}:null)})).filter(f=>f.geometry)};updateLayers();makeLabels();if(fit||!fitted)home()},
    fly(lon,lat){if(map)map.easeTo({center:[lon,lat],zoom:Math.max(5.7,map.getZoom()),duration:450});else{focus=[lon,lat];zoom=Math.max(zoom,5.7);schedule()}},
    toggle(key,value){flags[key]=value;updateLayers();makeLabels()},home,setZoom};
};
