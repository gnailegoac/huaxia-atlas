(() => {
  'use strict';
  const chronicles = new Map(window.ATLAS_CIVILIZATION_EVENTS.all.map(event => [event.title,event]));
  const tracks = [], byId = new Map(), byYear = new Map(), byChronicle = new Map();
  const trackById = new Map();
  const groups = [['war',window.ATLAS_WAR_TRACKS],['person',window.ATLAS_PERSON_TRACKS]];
  // Index definitions before resolving references: two biographies may share a work,
  // just as a campaign and the people present may share one historical occurrence.
  for (const [kind, entries] of groups) {
    for (const entry of entries) {
      if (entry.scope !== 'huaxia' && entry.scope !== 'world') throw Error('缺少频道分区：'+entry.id);
      const track = {id:entry.id,name:entry.name,scope:entry.scope,kind,nodes:[]};
      tracks.push(track);
      trackById.set(track.id,track);
      for (const raw of entry.nodes) {
        if (raw.ref) continue;
        const chronicle = chronicles.get(raw.chronicleTitle);
        if (raw.chronicleTitle && !chronicle) throw Error('未匹配的文明纪事：'+raw.chronicleTitle);
        let node = chronicle && byChronicle.get(chronicle);
        if (!node) {
          node = {...chronicle,...raw,chronicle,tracks:[]};
          if (chronicle) byChronicle.set(chronicle,node);
          if (!byYear.has(node.year)) byYear.set(node.year,[]);
          byYear.get(node.year).push(node);
        }
        if (byId.has(raw.id)) throw Error('重复的频道节点：'+raw.id);
        byId.set(raw.id,node);
      }
    }
  }
  for (const [, entries] of groups) {
    for (const entry of entries) {
      const track = trackById.get(entry.id);
      for (const raw of entry.nodes) {
        const node = byId.get(raw.ref || raw.id);
        if (!node) throw Error('缺少频道节点：'+raw.ref);
        track.nodes.push(node);
        node.tracks.push(track);
      }
      track.nodes.sort((a,b) => a.year-b.year);
    }
  }
  window.ATLAS_CHANNELS = {tracks,byId,byYear,byChronicle,trackById};
})();
