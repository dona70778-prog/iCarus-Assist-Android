#!/usr/bin/env node
/*
 * report_duplicates.js — analizza i codici duplicati dentro la stessa marca.
 *
 * Uso:
 *   node tools/report_duplicates.js              (tutte le marche)
 *   node tools/report_duplicates.js Bosch        (solo una marca, case-insensitive)
 *
 * Classifica ogni gruppo di duplicati:
 *   - IDENTICI: descrizione/causa/soluzione/gravita/fonte uguali (candidati a merge sicuro)
 *   - VARIANTI: campi diversi (NON toccare: richiedono verifica sul manuale)
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const JS_DIR = path.join(__dirname, "..", "assets", "carm-assist", "js");
const only = (process.argv[2] || "").trim().toLowerCase();

const sandbox = {};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.self = sandbox;
sandbox.console = console;
sandbox.setTimeout = setTimeout;
sandbox.clearTimeout = clearTimeout;
sandbox.navigator = { language: "it" };
sandbox.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
sandbox.location = { href: "" };
sandbox.document = {
  documentElement: {}, body: {},
  createElement() { return { style: {}, setAttribute() {}, appendChild() {}, addEventListener() {}, querySelector() { return null; } }; },
  querySelector() { return null; }, querySelectorAll() { return []; },
  getElementById() { return null; }, addEventListener() {},
};
vm.createContext(sandbox);

for (const f of ["extra-data.js", "data.js"]) {
  new vm.Script(fs.readFileSync(path.join(JS_DIR, f), "utf8"), { filename: f }).runInContext(sandbox);
}

const DB = sandbox.CARM_ASSIST;
if (!DB || !Array.isArray(DB.marche)) { console.error("CARM_ASSIST non disponibile"); process.exit(1); }

const key = (v) => String(v == null ? "" : v).trim().toUpperCase();
const norm = (v) => String(v == null ? "" : v).trim();

let totalGroups = 0, identGroups = 0, variantGroups = 0;
const examples = [];

for (const b of DB.marche) {
  if (only && String(b.nome).toLowerCase() !== only && String(b.id).toLowerCase() !== only) continue;
  const groups = new Map();
  (b.codici || []).forEach((cd, i) => {
    const k = key(cd && cd.codice);
    if (!k) return;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push({ cd, i });
  });
  for (const [k, list] of groups) {
    if (list.length < 2) continue;
    totalGroups++;
    const sig = (cd) => [norm(cd.descrizione), norm(cd.causa), norm(cd.soluzione), norm(cd.gravita), norm(cd.fonte)].join("\u0001");
    const firstSig = sig(list[0].cd);
    const identical = list.every((x) => sig(x.cd) === firstSig);
    if (identical) identGroups++; else variantGroups++;
    if (examples.length < 60) {
      examples.push({ brand: b.nome, code: k, identical, count: list.length, items: list.map((x) => ({
        descrizione: norm(x.cd.descrizione).slice(0, 70),
        gravita: norm(x.cd.gravita),
        modelli: (x.cd.modelli || []).length,
        fonte: norm(x.cd.fonte).slice(0, 60),
      })) });
    }
  }
}

console.log(`Gruppi duplicati: ${totalGroups} | identici: ${identGroups} | varianti: ${variantGroups}`);
for (const ex of examples) {
  console.log(`\n[${ex.identical ? "IDENTICI" : "VARIANTI"}] ${ex.brand} · ${ex.code} (x${ex.count})`);
  ex.items.forEach((it, n) => {
    console.log(`  #${n + 1} grav=${it.gravita || "-"} modelli=${it.modelli} fonte="${it.fonte}" desc="${it.descrizione}"`);
  });
}
