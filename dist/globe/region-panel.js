(() => {
  'use strict';
  const svgNS = 'http://www.w3.org/2000/svg';
  const outlines = new WeakMap();
  const yearText = year => (year < 0 ? '公元前 ' : '公元 ') + Math.abs(year) + ' 年';
  function make(tag, className, content) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content) el.textContent = content;
    return el;
  }

  // Fit the selected map geometry into a thumbnail with an equirectangular
  // projection at its central latitude. Separate islands and interior rings survive.
  function outline(geometry) {
    if (outlines.has(geometry)) return outlines.get(geometry);
    const polygons = geometry.type === 'MultiPolygon' ? geometry.coordinates : [geometry.coordinates];
    let west = Infinity, east = -Infinity, south = Infinity, north = -Infinity;
    for (const polygon of polygons) for (const [x,y] of polygon[0]) {
      west = Math.min(west,x); east = Math.max(east,x);
      south = Math.min(south,y); north = Math.max(north,y);
    }
    const cos = Math.cos((north + south) * Math.PI / 360);
    const scale = Math.min(94 / ((east-west)*cos || 1), 62 / (north-south || 1));
    const commands = [];
    for (const polygon of polygons) for (const ring of polygon) {
      let lastX, lastY;
      for (const [lon,lat] of ring) {
        const x = 50 + (lon - (west+east)/2)*cos*scale;
        const y = 34 - (lat - (north+south)/2)*scale;
        if (lastX !== undefined && Math.hypot(x-lastX,y-lastY) < 0.42) continue;
        commands.push((lastX === undefined ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1));
        lastX = x; lastY = y;
      }
      commands.push('Z');
    }
    const path = commands.join('');
    outlines.set(geometry,path);
    return path;
  }
  function silhouette(region) {
    const svg = document.createElementNS(svgNS,'svg');
    svg.setAttribute('viewBox','0 0 100 68');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('class','silhouette');
    const path = document.createElementNS(svgNS,'path');
    path.setAttribute('d',outline(region.geometry));
    path.setAttribute('fill-rule','evenodd');
    svg.append(path);
    return svg;
  }
  function sourceLink(label, url) {
    const a = make('a','',label);
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  window.createRegionPanel = ({highlight, enableRegions}) => {
    const root = document.getElementById('regionPanel');
    const list = document.getElementById('regionList'), details = document.getElementById('regionDetails');
    const heading = document.getElementById('regionHeading'), count = document.getElementById('regionCount');
    const back = document.getElementById('regionBack'), opener = document.getElementById('regionsOpen');
    const sheetSize = new ResizeObserver(() => {
      if (root.classList.contains('openCompact')) {
        root.closest('main').style.setProperty('--sheet-height',root.offsetHeight+'px');
      }
    });
    sheetSize.observe(root);
    let frame, selected = null, enabled = true;
    function openCompact(open) {
      root.classList.toggle('openCompact',open);
      opener.setAttribute('aria-expanded',String(open));
    }
    function render(message) {
      const info = selected && window.polityInfoAt(frame,selected);
      list.hidden = !!info; details.hidden = !info; back.hidden = !info; count.hidden = !!info;
      heading.textContent = info ? '政权资料' : '本年疆域';
      root.classList.toggle('hasSelection',!!info);
      if (!info) {
        details.replaceChildren();
        count.textContent = frame.regions.length + ' 个';
        list.replaceChildren();
        if (message) list.append(make('p','regionHint',message));
        if (!frame.regions.length) list.append(make('p','regionHint','这一年暂无可考疆界。'));
        for (const region of frame.regions) {
          const b = make('button','regionRow');
          b.type = 'button';
          const icon = make('span','regionThumb');
          icon.style.setProperty('--territory',region.color); icon.append(silhouette(region));
          b.append(icon,make('span','regionRowName',region.name),make('span','rowArrow','›'));
          b.addEventListener('click',() => {
            if (!enabled) enableRegions();
            select(region); back.focus({preventScroll:true});
          });
          list.append(b);
        }
        return;
      }
      details.replaceChildren();
      const hero = make('div','regionHero'), title = make('div','regionTitle');
      title.append(make('p','regionDate',yearText(frame.year)+' · '+frame.eraName),make('h3','',selected.name));
      const figure = make('div','regionFigure');
      figure.style.setProperty('--territory',selected.color); figure.append(silhouette(selected));
      hero.append(title,figure); details.append(hero);
      const facts = make('dl','regionFacts');
      function fact(label,value) {
        if (value) facts.append(make('dt','',label),make('dd','',value));
      }
      fact(info.capitalKind?.includes('行在')?'行在':'都城',info.capital); fact('君主',info.ruler);
      if (info.places?.length) fact('图内地名',info.places.join('、'));
      if (!facts.childElementCount && !info.summary) fact('疆域资料', info.coverageLabel);
      if (facts.childElementCount) details.append(facts);
      if (info.summary) details.append(make('p','regionSummary',info.summary));
      const evidence = make('details','regionEvidence');
      evidence.append(make('summary','','资料依据'));
      const sources = make('div','sourceNotes');
      const from = info.boundaryFrom, to = info.boundaryTo;
      sources.append(make('p','',info.coverageLabel));
      if (Number.isInteger(from) && Number.isInteger(to)) {
        sources.append(make('p','','疆域图适用年份　'+yearText(from)+(to === from ? '' : ' 至 '+yearText(to))));
      }
      if (frame.year > 420 && frame.note) sources.append(make('p','',frame.note));
      const links = new Set();
      for (const [text,url] of [[info.boundarySource,info.boundarySourceUrl],[frame.source,frame.sourceUrl],[info.factsSource,info.factsSourceUrl],[info.capitalSource,info.capitalSourceUrl],[info.rulerSource,info.rulerSourceUrl]]) {
        if (text && url && !links.has(url)) { sources.append(sourceLink(text,url)); links.add(url); }
      }
      evidence.append(sources); details.append(evidence);
    }
    function select(region) {
      selected = region; highlight(region); render();
      if (region) openCompact(true);
      root.scrollTop = 0;
    }
    back.onclick = () => {
      const previous = selected?.name;
      select(null);
      const buttons = Array.from(list.querySelectorAll('button'));
      buttons.find(b => b.querySelector('.regionRowName').textContent === previous)?.focus({preventScroll:true});
    };
    function close() {
      select(null); openCompact(false);
      if (opener.offsetWidth) opener.focus({preventScroll:true});
    }
    document.getElementById('regionClose').onclick = close;
    opener.onclick = () => {
      if (root.classList.contains('openCompact')) close();
      else {openCompact(true); (selected ? back : list.querySelector('button'))?.focus({preventScroll:true});}
    };
    return {
      select, close, get selected(){return selected;},
      setEnabled(show) {enabled = show; if (!show) {select(null); openCompact(false);}},
      setFrame(next) {
        const previous = selected;
        const named = previous && next.regions.find(region => region.name === previous.name);
        // A name such as Jin can return centuries later for a different polity.
        const continued = named && !window.GLOBE_HISTORY.frames.some(f =>
          f.year > Math.min(frame.year,next.year) && f.year < Math.max(frame.year,next.year) &&
          !f.regions.some(region => region.name === previous.name));
        const match = continued ? named : null;
        frame = next; selected = match || null; highlight(selected);
        const message = previous && !named ? yearText(next.year)+'的图中未单列'+previous.name+'。' : '';
        render(message);
      }
    };
  };
})();
