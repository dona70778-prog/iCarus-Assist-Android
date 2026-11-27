"use strict";
// Ricostruisce l'inventario /novita da data.js + extra-data.js (fonte di verità: assets/carm-assist)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..", "assets", "carm-assist", "js");
function load(file) {
  const src = fs.readFileSync(path.join(root, file), "utf8");
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: file });
  return ctx.window;
}

const w1 = load("data.js");
const db = w1.CARM_DB || w1.carmDB || Object.values(w1).find((v) => v && typeof v === "object" && Array.isArray(v.marche)) || null;
if (!db) {
  const keys = Object.keys(w1);
  console.error("data.js: chiavi finestra =", keys.join(", "));
  process.exit(1);
}
const w2 = load("extra-data.js");
const extra = w2.CARM_EXTRA || {};

// Dedup marchi: data.js vince, extra-data aggiunge solo se assente
const brands = new Map();
for (const b of db.marche) {
  const key = b.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (!brands.has(key)) brands.set(key, { nome: b.nome, id: b.id, sito: b.sito || "", models: [], codes: [], docs: [] });
}
for (const b of db.marche) {
  const key = b.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const cur = brands.get(key);
  if (!cur) continue;
  for (const m of b.modelli || []) cur.models.push(m.nome || m);
  for (const c of b.codici || []) cur.codes.push(c.codice);
  for (const d of b.documenti || []) cur.docs.push(d.titolo);
}

// extra-data: nuovi marchi + updates[]
for (const b of extra.brands || []) {
  const key = b.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (!brands.has(key)) {
    brands.set(key, { nome: b.nome, id: b.id || key, sito: b.sito || "", models: [], codes: [], docs: [] });
  }
  const cur = brands.get(key);
  for (const m of b.models || []) cur.models.push(m.nome || m);
}
for (const u of extra.updates || []) {
  // updates deduplica per codice: vince il primo → qui registriamo solo i codici nuovi
  if (u.codice) brands.get(u.marca && (brands.has(u.marca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) ? u.marca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : null))?.codes.push(u.codice);
}

const out = {};
for (const b of [...brands.values()].sort((a, z) => a.nome.localeCompare(z.nome, "it"))) {
  out[b.nome] = { models: [...new Set(b.models)], codes: [...new Set(b.codes)], docs: [...new Set(b.docs)] };
}
fs.writeFileSync(path.join(__dirname, "..", "novita_inventory.json"), JSON.stringify(out, null, 1) + "\n");
const line = (b) => `${b.nome}\tmod=${out[b.nome].models.length}\tcod=${out[b.nome].codes.length}\tdoc=${out[b.nome].docs.length}`;
console.log([...brands.values()].map(line).join("\n"));
console.log(`\nTotale marche: ${Object.keys(out).length}`);
