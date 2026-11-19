// Pacific-centred world map for this film (Kwajalein, the US and Moscow on one sheet) + US states.  node mkmap.mjs
import fs from 'fs'; import {geoMercator, geoPath} from 'd3-geo'; import {feature} from 'topojson-client';
const NM = '/home/claude/anthropic_v2/node_modules';
const w = JSON.parse(fs.readFileSync(NM + '/world-atlas/countries-50m.json'));
const us = JSON.parse(fs.readFileSync(NM + '/us-atlas/states-10m.json'));
const proj = geoMercator().rotate([-180, 0]).scale(1920 / (2 * Math.PI)).translate([960, 640]);
const path = geoPath(proj);
const r = d => d.replace(/(\d+\.\d)\d+/g, '$1');
const countries = feature(w, w.objects.countries).features.map(f => ({id: f.id, n: f.properties.name, d: r(path(f) || '')})).filter(c => c.d);
const states = feature(us, us.objects.states).features.map(f => ({id: f.id, n: f.properties.name, d: r(path(f) || '')})).filter(c => c.d);
const pts = {starbase: [-97.156, 25.997], omelek: [167.743, 9.048], hawthorne: [-118.33, 33.92], elsegundo: [-118.41, 33.92], moscow: [37.62, 55.75], cape: [-80.58, 28.56], vandenberg: [-120.61, 34.63], mcgregor: [-97.41, 31.44],
  redmond: [-122.12, 47.67], hawaii: [-157.8, 21.3], kyiv: [30.52, 50.45], sevastopol: [33.52, 44.6], memphis: [-90.05, 35.15], logan: [-111.83, 41.74], dc: [-77.04, 38.9], la: [-118.24, 34.05], pacific: [-140, 12], mexico: [-102.5, 23.6],
  turks: [-71.8, 21.7], indian: [95, -25], boulder: [-105.27, 40.01], paloalto: [-122.14, 37.44], london: [-0.12, 51.5], newyork: [-74.0, 40.71], brownsville: [-97.5, 25.9]};
const P = Object.fromEntries(Object.entries(pts).map(([k, v]) => [k, proj(v).map(x => +x.toFixed(1))]));
fs.writeFileSync('src/map.json', JSON.stringify({countries, states, P}));
console.log(countries.length, states.length, JSON.stringify(P), (fs.statSync('src/map.json').size / 1e6).toFixed(2) + ' MB');
