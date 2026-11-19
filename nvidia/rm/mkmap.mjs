// Pacific-centred world map for this film (Taiwan and the US west coast on one sheet) + US states.  node mkmap.mjs
import fs from 'fs'; import {geoMercator, geoPath} from 'd3-geo'; import {feature} from 'topojson-client';
const NM = '/home/claude/anthropic_v2/node_modules';
const w = JSON.parse(fs.readFileSync(NM + '/world-atlas/countries-50m.json'));
const us = JSON.parse(fs.readFileSync(NM + '/us-atlas/states-10m.json'));
const proj = geoMercator().rotate([-180, 0]).scale(1920 / (2 * Math.PI)).translate([960, 640]);
const path = geoPath(proj);
const r = d => d.replace(/(\d+\.\d)\d+/g, '$1');
const countries = feature(w, w.objects.countries).features.map(f => ({id: f.id, n: f.properties.name, d: r(path(f) || '')})).filter(c => c.d);
const states = feature(us, us.objects.states).features.map(f => ({id: f.id, n: f.properties.name, d: r(path(f) || '')})).filter(c => c.d);
const pts = {taipei: [121.56, 25.03], bangkok: [100.5, 13.75], tacoma: [-122.44, 47.25], oneida: [-83.65, 37.27], beaverton: [-122.8, 45.49], sanjose: [-121.89, 37.34], santaclara: [-121.96, 37.35], hsinchu: [120.97, 24.8],
  phoenix: [-112.07, 33.45], singapore: [103.82, 1.35], kl: [101.69, 3.14], beijing: [116.4, 39.9], dc: [-77.04, 38.9], toronto: [-79.38, 43.65], corvallis: [-123.26, 44.56], sf: [-122.42, 37.77], tokyo: [139.69, 35.69]};
const P = Object.fromEntries(Object.entries(pts).map(([k, v]) => [k, proj(v).map(x => +x.toFixed(1))]));
fs.writeFileSync('src/map.json', JSON.stringify({countries, states, P}));
console.log(countries.length, states.length, JSON.stringify(P), (fs.statSync('src/map.json').size / 1e6).toFixed(2) + ' MB');
