// The globe uses the same dated geometries and gazetteer as the original atlas.
// Battlefield markers belong to the event view and have no place-name layer here.
window.GLOBE_HISTORY = {
  eras: window.ATLAS.eras,
  frames: window.ATLAS.frames.map(frame => ({
    year: frame.year,
    era: frame.era,
    source: frame.source,
    sourceUrl: frame.sourceUrl,
    note: frame.year === 200
      ? '所收地点为代表驻地。当时实际控制范围存在差异，本幅仅标地名。'
      : frame.note,
    regions: frame.regions,
    places: frame.places.filter(place => !['战场', '事件地点'].includes(place.kind)),
  })),
};
