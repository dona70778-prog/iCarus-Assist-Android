#!/usr/bin/env node
/*
 * check_data.js — controlli pre-build sul sito embedded.
 *
 * Uso (dalla root di carm_assist_android):
 *   node tools/check_data.js
 *
 * Verifica:
 *  1) sintassi (parse) di tutti i JS caricati da index.html;
 *  2) esecuzione di extra-data.js + data.js in sandbox per intercettare
 *     ReferenceError (es. costanti/globals non definiti = crash all'avvio);
 *  3) struttura minima di window.CARM_ASSIST;
 *  4) codici duplicati dentro la stessa marca e marche con id duplicato.
 *
 * Exit code: 1 se ci sono errori bloccanti, 0 altrimenti (i warning non bloccano).
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const JS_DIR = path.join(__dirname, "..", "assets", "carm-assist", "js");
const LOADED = [
  "extra-data.js",
  "data.js",
  "analyzer.js",
  "catalogue-language.js",
  "language.js",
  "app.js",
];

let blocking = 0;
function fail(msg) { blocking++; console.error("ERRORE: " + msg); }
function warn(msg) { console.warn("warning: " + msg); }

function read(file) {
  return fs.readFileSync(path.join(JS_DIR, file), "utf8");
}

// --- 1) Sintassi ---
for (const file of LOADED) {
  let code;
  try {
    code = read(file);
  } catch (e) {
    fail(`${file}: impossibile leggere (${e.message})`);
    continue;
  }
  try {
    new vm.Script(code, { filename: file });
  } catch (e) {
    fail(`${file}: errore di sintassi — ${e.message}`);
  }
}

// --- 2) Esecuzione in sandbox (solo extra-data + data) ---
const sandbox = {};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.self = sandbox;
sandbox.console = console;
sandbox.setTimeout = setTimeout;
sandbox.clearTimeout = clearTimeout;
sandbox.navigator = { language: "it", userAgent: "node" };
sandbox.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
sandbox.location = { href: "", search: "", hash: "" };
sandbox.document = {
  documentElement: {},
  body: {},
  createElement() { return { style: {}, setAttribute() {}, appendChild() {}, addEventListener() {}, querySelector() { return null; } }; },
  querySelector() { return null; },
  querySelectorAll() { return []; },
  getElementById() { return null; },
  addEventListener() {},
};
vm.createContext(sandbox);

for (const file of ["extra-data.js", "data.js"]) {
  try {
    const script = new vm.Script(read(file), { filename: file });
    script.runInContext(sandbox);
  } catch (e) {
    fail(`${file}: errore in esecuzione — ${e.name}: ${e.message}`);
  }
}

// --- 3) Struttura ---
const DB = sandbox.CARM_ASSIST;
if (!DB || !Array.isArray(DB.marche)) {
  fail("window.CARM_ASSIST.marche non è un array (data.js non ha esposto i dati).");
} else if (DB.marche.length === 0) {
  fail("window.CARM_ASSIST.marche è vuoto.");
}

if (blocking === 0) {
  // --- 4) Duplicati e conteggi ---
  const ids = new Map();
  let totBrand = 0, totModel = 0, totCode = 0, dupBrand = 0, dupCode = 0, emptyCode = 0;
  let dupIdentical = 0, dupVariant = 0;

  for (const b of DB.marche) {
    totBrand++;
    const id = String(b.id || "").toLowerCase();
    if (!id) {
      warn(`marca senza id: "${b.nome}"`);
    } else if (ids.has(id)) {
      dupBrand++;
      warn(`id marca duplicato: "${id}" (${ids.get(id)} / ${b.nome})`);
    } else {
      ids.set(id, b.nome);
    }
    if (Array.isArray(b.modelli)) totModel += b.modelli.length;
    // Raggruppa per codice e distingue:
    //  - IDENTICI  = stessi descrizione/causa/soluzione/gravita/fonte -> vero duplicato, va unito
    //  - VARIANTI  = stesso codice ma contenuto diverso (altra gamma/manuale) -> legittimo, non toccare
    const groups = new Map();
    let bIndex = 0;
    for (const cd of (Array.isArray(b.codici) ? b.codici : [])) {
      totCode++;
      bIndex++;
      const key = String(cd && cd.codice != null ? cd.codice : "").trim().toUpperCase();
      if (!key) { emptyCode++; continue; }
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ cd, i: bIndex });
    }
    for (const [key, list] of groups) {
      if (list.length < 2) continue;
      dupCode++;
      const sig = (cd) => [cd.descrizione, cd.causa, cd.soluzione, cd.gravita, cd.fonte]
        .map((v) => String(v == null ? "" : v).trim()).join("\u0001");
      const isIdentical = list.every((x) => sig(x.cd) === sig(list[0].cd));
      if (isIdentical) {
        dupIdentical++;
        if (dupIdentical <= 20) warn(`codice duplicato IDENTICO in "${b.nome}": ${key} (occorrenze #${list.map((x) => x.i).join(", #")}) -> unibile`);
      } else {
        dupVariant++;
      }
    }
  }

  console.log("");
  console.log(`Marche: ${totBrand} | Modelli: ${totModel} | Codici: ${totCode}`);
  console.log(`Duplicati: marche ${dupBrand}, codici ${dupCode} (identici ${dupIdentical}, varianti ${dupVariant}), codici vuoti ${emptyCode}`);
  if (emptyCode > 0) warn(`${emptyCode} codici con campo "codice" vuoto.`);
  if (dupVariant > 0) console.log(`Nota: ${dupVariant} gruppi sono varianti legittime (stesso codice su gamme/manuali diversi): non vanno uniti.`);
}

console.log("");
if (blocking > 0) {
  console.error(`FALLITO: ${blocking} errore/i bloccante/i.`);
  process.exit(1);
}
console.log("OK: controlli dati superati.");
