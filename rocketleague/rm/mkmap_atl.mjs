// North Atlantic map for the Rockstar film: the US, Canada and Western Europe on one Mercator, for London to New York, California to New York, Florida.  node mkmap_atl.mjs
import fs from 'fs'; import {geoMercator, geoPath} from 'd3-geo'; import {feature} from 'topojson-client';
const NM = '/home/claude/anthropic_v2/node_modules';
const w = JSON.parse(fs.readFileSync(NM + '/world-atlas/countries-50m.json'));
const proj = geoMercator().center([-58, 41]).scale(430).translate([960, 540]).clipExtent([[-1800, -1400], [3720, 2480]]);
const path = geoPath(proj); const r = d => d.replace(/(\d+\.\d)\d+/g, '$1');
const fc = feature(w, w.objects.countries); const out = [];
const KEEP = new Set(['United States of America', 'Canada', 'Mexico', 'Cuba', 'Bahamas', 'Greenland', 'Iceland', 'United Kingdom', 'Ireland', 'France', 'Spain', 'Portugal', 'Belgium', 'Netherlands', 'Germany', 'Denmark', 'Norway', 'Sweden', 'Italy', 'Switzerland', 'Austria', 'Morocco', 'Algeria', 'Guatemala', 'Belize', 'Honduras', 'Haiti', 'Dominican Rep.', 'Jamaica', 'Puerto Rico', 'Luxembourg', 'Poland', 'Czechia', 'Western Sahara', 'Mauritania', 'Tunisia', 'Libya']);
for (const f of fc.features) { if (!KEEP.has(f.properties.name)) continue; const d = path(f); if (d) out.push({n: f.properties.name, d: r(d)}); }
const PL = {london: [-0.1276, 51.5072], dundee: [-2.9707, 56.462], edinburgh: [-3.1883, 55.9533], newyork: [-73.9969, 40.7233], redwood: [-122.2364, 37.4852], tallahassee: [-84.2807, 30.4383], washington: [-77.0369, 38.9072], losangeles: [-118.2437, 34.0522], miami: [-80.1918, 25.7617], toronto: [-79.3832, 43.6532], lincoln: [-0.5406, 53.2307]};
const P = Object.fromEntries(Object.entries(PL).map(([k, v]) => [k, proj(v).map(x => Math.round(x * 10) / 10)]));
fs.writeFileSync('src/rsmap_atl.json', JSON.stringify({countries: out, P}));
console.log(out.length, 'countries', JSON.stringify(P), fs.statSync('src/rsmap_atl.json').size);
