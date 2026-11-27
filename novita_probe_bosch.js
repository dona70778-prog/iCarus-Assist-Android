const s = require('fs').readFileSync('bosch_td.html', 'utf8');
const pats = [/(\/api\/[A-Za-z0-9_\-./?=&%]+)/g, /fetch\([^)]{0,150}\)/g, /src="[^"]+\.js[^"]*"/g, /window\.[A-Za-z_$]{2,40} ?=/g, /data-[a-z-]+="[^"]{2,60}"/g];
const out = new Set();
for (const p of pats) for (const m of s.matchAll(p)) out.add(m[0]);
console.log([...out].slice(0, 80).join('\n'));
console.log('---TITLE---');
const t = s.match(/<title>[^<]*</);
if (t) console.log(t[0]);
