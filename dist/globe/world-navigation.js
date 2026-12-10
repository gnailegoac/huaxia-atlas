(() => {
  'use strict';
  // A preset is a camera position and a window for nearby label anchors.
  // Geographic windows can overlap, particularly around the Mediterranean.
  const areas = {
    world:{name:'地球全景',camera:[50,29,1]},
    china:{name:'中华地区',camera:[106,34,2.8],bounds:[70,5,146,57],regional:true},
    europe:{name:'欧洲',camera:[15,48,2.9],bounds:[-30,34,63,74]},
    westasia:{name:'西亚',camera:[44,33,3.6],bounds:[24,12,73,48]},
    southasia:{name:'南亚',camera:[79,24,3.5],bounds:[59,2,98,39]},
    eastasia:{name:'东亚与东南亚',camera:[112,24,2.05],bounds:[77,-12,155,61]},
    centralasia:{name:'中亚与北亚',camera:[75,48,2.1],bounds:[40,27,180,78]},
    africa:{name:'非洲',camera:[19,1,1.8],bounds:[-26,-36,62,38]},
    northamerica:{name:'北美与中美洲',camera:[-99,32,1.85],bounds:[-173,7,-47,80]},
    southamerica:{name:'南美洲',camera:[-66,-17,1.95],bounds:[-94,-57,-30,14]},
    oceania:{name:'大洋洲',camera:[163,-15,1.8],bounds:[110,-54,-108,29]},
    nile:{name:'尼罗河谷',camera:[31,26,5],bounds:[20,15,39,34]},
    andes:{name:'安第斯山脉',camera:[-72,-15,4],bounds:[-84,-37,-61,3]},
    yellow:{name:'黄河中游',camera:[110.8,36.7,6.5],regional:true,bounds:[99,27,125,46]},
    sichuan:{name:'四川盆地',camera:[105.2,30.4,7],regional:true,bounds:[95,21,117,40]}
  };
  const surfaceAreas = new WeakMap();
  function areaOf(region) {
    if(Number.isFinite(region.areaKm2))return region.areaKm2;
    const g=region.geometry;
    if(surfaceAreas.has(g))return surfaceAreas.get(g);
    const rad=Math.PI/180;
    const polygons=g.type==='Polygon'?[g.coordinates]:g.coordinates;
    let area=0;
    for(const rings of polygons)for(const [index,ring] of rings.entries()){
      let sum=0;
      for(let i=1;i<ring.length;i++){
        const [ax,ay]=ring[i-1],[bx,by]=ring[i];
        const dx=((bx-ax+540)%360-180)*rad;
        sum+=dx*(Math.sin(ay*rad)+Math.sin(by*rad));
      }
      area+=(index===0?1:-1)*Math.abs(sum)*6371**2/2;
    }
    surfaceAreas.set(g,area);return area;
  }
  function nearArea(area, lon, lat) {
    const box=areas[area]?.bounds;
    if (!box) return true;
    const [w,s,e,n]=box;
    // The Pacific window crosses the date line. Its western edge follows
    // Australia and New Guinea rather than pulling all of the Philippines in.
    if(area==='oceania' && lon>0 && ((lon<130 && lat> -10) || (lon<145 && lat>11)))return false;
    return lat>=s && lat<=n && (w<=e ? lon>=w && lon<=e : lon>=w || lon<=e);
  }
  const rows = [
    [-27,'欧洲','罗马元首制建立','屋大维获得奥古斯都称号。罗马是元首制的政治中心。','europe',12.49,41.89,'OpenStax 世界史','https://openstax.org/books/world-history-volume-1/pages/6-5-the-age-of-augustus'],
    [330,'欧洲','君士坦丁堡成为帝都','君士坦丁在博斯普鲁斯海峡建立新的帝都。','europe',28.98,41.01,'OpenStax 世界史','https://openstax.org/books/world-history-volume-1/pages/10-1-the-eastward-shift'],
    [762,'亚洲','巴格达建城','阿拔斯王朝在底格里斯河畔营建新都。','westasia',44.36,33.34,'《伊朗百科全书》','https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/'],
    [969,'非洲','开罗建城','法蒂玛王朝征服埃及，在福斯塔特以北建城。','africa',31.25,30.05,'埃及旅游和文物部','https://egymonuments.gov.eg/collections/historical-cairo/'],
    [1453,'欧洲','君士坦丁堡易主','奥斯曼军攻取君士坦丁堡，拜占庭帝国终结。','europe',28.98,41.01,'OpenStax 世界史','https://openstax.org/books/world-history-volume-2/pages/4-2-the-ottoman-empire'],
    [1468,'非洲','桑海占领廷巴克图','桑海的势力沿尼日尔河扩张，取得廷巴克图。','africa',-3.01,16.77,'OpenStax 世界史','https://openstax.org/books/world-history-volume-2/pages/3-2-the-songhai-empire'],
    [1521,'美洲','特诺奇蒂特兰陷落','西班牙与原住民盟军攻占墨西加人的都城。','northamerica',-99.13,19.43,'墨西哥国家人类学与历史研究所','https://inah.gob.mx/boletines/conmemoran-504-anos-de-la-resistencia-mexica-en-tlatelolco'],
    [1526,'亚洲','莫卧儿王朝建立','巴布尔击败德里苏丹，进入德里和阿格拉。','southasia',77.22,28.64,'OpenStax 世界史','https://openstax.org/books/world-history-volume-2/pages/2-1-india-and-international-connections'],
    [1533,'美洲','西班牙人进入库斯科','印加都城陷落，安第斯山区仍有印加势力活动。','southamerica',-71.98,-13.52,'美国国会图书馆','https://www.loc.gov/exhibits/exploring-the-early-americas/pizarro-and-the-incas.html']
  ];
  const milestones=rows.map(([year,group,title,detail,area,lon,lat,source,sourceUrl])=>({
    year,group,title,detail,area,lon,lat,source,sourceUrl
  }));
  const isSeat=place=>!!place.capitalOf||place.rank===1||/都|京师|行在/.test(place.kind||'');
  function placeLabelLevels(places) {
    const anchors=[], towns=[], settlements=[], levels=new Map();
    const radians=Math.PI/180;
    for (const place of places) {
      if (/战场|事件地点/.test(place.kind||'')) continue;
      const lon=place.lon*radians, lat=place.lat*radians;
      const location=[Math.cos(lat)*Math.cos(lon),Math.cos(lat)*Math.sin(lon),Math.sin(lat)];
      if (isSeat(place)||place.major||place.rank===2) anchors.push(location);
      else {
        const group=place.rank>=3&&!place.major ? settlements : towns;
        group.push({place,location,nearest:4});
      }
    }
    // Choose the most isolated site next. Its chord distance to earlier sites
    // gives nested detail levels that stay stable when the globe is rotated.
    function measureFrom([x,y,z],remaining) {
      for (const site of remaining) {
        const [sx,sy,sz]=site.location;
        site.nearest=Math.min(site.nearest,(sx-x)**2+(sy-y)**2+(sz-z)**2);
      }
    }
    for (const remaining of [towns,settlements]) {
      const detail=remaining===settlements;
      for (const anchor of anchors) measureFrom(anchor,remaining);
      while (remaining.length) {
        let farthest=0;
        for (let i=1;i<remaining.length;i++) {
          if (remaining[i].nearest>remaining[farthest].nearest) farthest=i;
        }
        const [site]=remaining.splice(farthest,1);
        levels.set(site.place,{spacing:Math.sqrt(site.nearest),detail});
        anchors.push(site.location);
        measureFrom(site.location,remaining);
      }
    }
    return levels;
  }
  function showsPlace(place,levels,zoom,radius,overview,active=false) {
    if (/战场|事件地点/.test(place.kind||'')) return false;
    if (active) return true;
    if (zoom<(place.minZoom||0) || (overview&&!isSeat(place)&&!place.major)) return false;
    const level=levels.get(place);
    if (!level) return true;
    return level.detail ? zoom>=4.8 && level.spacing*radius>=145 : level.spacing*radius>=115;
  }
  window.WORLD_NAVIGATION={areas,nearArea,areaOf,milestones,isSeat,placeLabelLevels,showsPlace};
})();
