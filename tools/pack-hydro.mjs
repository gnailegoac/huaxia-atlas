// These generated GeoJSON datasets store long lines as decimal degree pairs.
// Keep the feature properties and array nesting in the original script. Only
// replace coordinate lines that round-trip exactly at the supported scales.
const position = String.raw`\[\s*[-\d.eE+]+\s*,\s*[-\d.eE+]+\s*\]`;
const linePattern = new RegExp(String.raw`\[\s*${position}(?:\s*,\s*${position})*\s*\]`, 'g');
const coordinatesPattern = /"coordinates"\s*:\s*\[[\s\d.eE+,\-\[\]]*\]/g;

// Included in the online output. Read each line in its original feature order.
function makeLineReader(encoded) {
  const bytes = atob(encoded);
  let offset = 0;

  function readDelta() {
    let value = 0;
    let shift = 0;
    let byte;
    do {
      byte = bytes.charCodeAt(offset++);
      value |= (byte & 127) << shift;
      shift += 7;
    } while (byte >= 128);
    return (value >>> 1) ^ -(value & 1);
  }

  return function readLine(count, scale) {
    const points = new Array(count);
    let lon = 0;
    let lat = 0;
    for (let i = 0; i < count; i++) {
      lon += readDelta();
      lat += readDelta();
      points[i] = [lon / scale, lat / scale];
    }
    return points;
  };
}

export function packHydro(source) {
  const bytes = [];

  function writeDelta(delta) {
    let value = (delta << 1) ^ (delta >> 31);
    while (value >= 128) {
      bytes.push(128 | (value & 127));
      value >>>= 7;
    }
    bytes.push(value);
  }

  function encodeLine(original) {
    const points = JSON.parse(original);
    const scale = [1000, 10000].find(factor => points.every(pair => pair.every(value =>
      Math.abs(value) <= 180 && !Object.is(value, -0) && Math.round(value * factor) / factor === value)));
    if (!scale) return original;

    let lon = 0;
    let lat = 0;
    for (const [longitude, latitude] of points) {
      const nextLon = Math.round(longitude * scale);
      const nextLat = Math.round(latitude * scale);
      writeDelta(nextLon - lon);
      writeDelta(nextLat - lat);
      lon = nextLon;
      lat = nextLat;
    }
    return 'readHydroLine(' + points.length + ',' + scale + ')';
  }

  const packed = source.replace(coordinatesPattern, coordinates => coordinates.replace(linePattern, encodeLine));
  if (!bytes.length) return source;
  const encoded = Buffer.from(bytes).toString('base64');
  const decoder = makeLineReader.toString().replace(/\r\n/g, '\n');
  return '{\nconst readHydroLine = (' + decoder + ')("' + encoded + '");\n' + packed + '\n}';
}
