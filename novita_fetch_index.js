// Fetch complete Bosch TD document index (paginated) and save locally
const TOKEN = 'f76c6ff43e594a838926f514ea895d0d049dfa10';
const BASE = 'https://bosch-us.boschhc-documents.com/api/v2/documents/';
const fs = require('fs');

async function get(url) {
  const r = await fetch(url, { redirect: 'follow' });
  if (!r.ok) throw new Error(url + ' -> HTTP ' + r.status);
  return r.json();
}

(async () => {
  const all = [];
  let page = 1, total = 0;
  while (true) {
    const url = `${BASE}?token=${TOKEN}&productgroup=&page=${page}&pageSize=100&query=&sort=g_datum.desc&sprache=&brand=`;
    const j = await get(url);
    if (!j.meta || !j.meta.success) throw new Error('bad meta on page ' + page);
    total = j.meta.totalCount;
    all.push(...(j.data || []));
    process.stdout.write(`page ${page}: got ${(j.data||[]).length}, total ${total}\n`);
    if (all.length >= total) break;
    page++;
    if (page > 30) throw new Error('safety stop');
    await new Promise(r => setTimeout(r, 300));
  }
  // dedupe by id+filename
  const seen = new Set();
  const docs = all.filter(d => { const k = d.id + '|' + (d.filename || ''); if (seen.has(k)) return false; seen.add(k); return true; });
  fs.writeFileSync('bosch_index_full.json', JSON.stringify({ fetchedAt: new Date().toISOString(), totalCount: total, documents: docs }, null, 1));
  console.log(`saved ${docs.length} unique documents -> bosch_index_full.json`);
  // summary by art type
  const byArt = {};
  for (const d of docs) { const a = String(d.artNr); byArt[a] = (byArt[a] || 0) + 1; }
  console.log('by art:', JSON.stringify(byArt));
})().catch(e => { console.error('ERROR:', e.message); process.exit(1); });
