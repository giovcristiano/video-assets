// World map for the Pokémon GO film (rollout, Kyoto trip, Scopely). Natural Earth projection at 1920x1080; country paths + city points.  node mkworld.mjs
import fs from 'fs'; import {geoNaturalEarth1, geoPath} from 'd3-geo'; import {feature} from 'topojson-client';
const w = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
const proj = geoNaturalEarth1().scale(330).translate([960, 590]); const path = geoPath(proj); const r = d => d.replace(/(\d+\.\d)\d+/g, '$1');
const fc = feature(w, w.objects.countries); const out = [];
for (const f of fc.features) { if (f.properties.name === 'Antarctica') continue; const d = path(f); if (d) out.push({n: f.properties.name, d: r(d)}); }
const PL = {sf: [-122.42, 37.77], ny: [-74.0, 40.71], chicago: [-87.62, 41.88], tokyo: [139.69, 35.69], kyoto: [135.77, 35.01], sydney: [151.21, -33.87], auckland: [174.76, -36.85], london: [-0.13, 51.51], riyadh: [46.68, 24.71], la: [-118.24, 34.05], seattle: [-122.33, 47.6], indiana: [-86.9, 40.4], washington: [-77.03, 38.89], mtv: [-122.08, 37.42], wtexas: [-101.85, 33.58], austin: [-97.74, 30.27], yangon: [96.16, 16.84], berkeley: [-122.27, 37.87], baghdad: [44.36, 33.31], dortmund: [7.47, 51.51], yokohama: [139.64, 35.44], taipei: [121.47, 25.01], portoalegre: [-51.23, -30.03], sentosa: [103.83, 1.25], montreal: [-73.57, 45.5], copenhagen: [12.57, 55.68], boston: [-71.06, 42.36], brisbane: [153.03, -27.47], lisbon: [-9.14, 38.72], marseille: [5.37, 43.3], munich: [11.58, 48.14], rio: [-43.17, -22.91]};
const P = Object.fromEntries(Object.entries(PL).map(([k, v]) => [k, proj(v).map(x => Math.round(x * 10) / 10)]));
fs.writeFileSync('src/pgworld.json', JSON.stringify({countries: out, P}));
console.log(out.length, 'countries', JSON.stringify(P), fs.statSync('src/pgworld.json').size);
