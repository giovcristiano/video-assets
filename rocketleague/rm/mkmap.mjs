// UK-centred map for the Rockstar film (Dundee, London, Oxfordshire). Mercator; land paths at the base scale, places in the same pixels.  node mkmap.mjs
import fs from 'fs'; import {geoMercator, geoPath} from 'd3-geo'; import {feature} from 'topojson-client';
const NM = '/home/claude/anthropic_v2/node_modules';
const w = JSON.parse(fs.readFileSync(NM + '/world-atlas/countries-10m.json'));
const proj = geoMercator().center([-3.2, 54.6]).scale(3900).translate([960, 540]).clipExtent([[-1400, -900], [3320, 1980]]);
const path = geoPath(proj); const r = d => d.replace(/(\d+\.\d)\d+/g, '$1');
const fc = feature(w, w.objects.countries); const out = [];
const KEEP = new Set(['United Kingdom', 'Ireland', 'France', 'Belgium', 'Netherlands', 'Germany', 'Denmark', 'Norway', 'Isle of Man', 'Jersey', 'Guernsey', 'Faeroe Is.', 'Luxembourg', 'Sweden']);
for (const f of fc.features) { if (!KEEP.has(f.properties.name)) continue; const b = path.bounds(f); if ((b[1][0] - b[0][0]) > 4500 && (b[1][1] - b[0][1]) > 2700) { console.log('skip full-extent', f.properties.name); continue; } const d = path(f); if (d) out.push({id: f.id, n: f.properties.name, d: r(d)}); }
const PL = {dundee: [-2.9707, 56.462], edinburgh: [-3.1883, 55.9533], london: [-0.1276, 51.5072], bicester: [-1.1536, 51.8997], oxford: [-1.2577, 51.752], glasgow: [-4.2518, 55.8642]};
const P = Object.fromEntries(Object.entries(PL).map(([k, v]) => [k, proj(v).map(x => Math.round(x * 10) / 10)]));
fs.writeFileSync('src/rsmap.json', JSON.stringify({countries: out, P}));
console.log(out.map(c => c.n).join(', '), JSON.stringify(P), fs.statSync('src/rsmap.json').size);
