#!/usr/bin/env node
/*
 * bump_version.js — incrementa la versione in pubspec.yaml.
 *
 * Uso (dalla root di carm_assist_android):
 *   node tools/bump_version.js            -> patch+1 e build+1 (3.4.106+106 -> 3.4.107+107)
 *   node tools/bump_version.js --minor    -> minor+1, patch=0, build+1
 *   node tools/bump_version.js --major    -> major+1, minor=0, patch=0, build+1
 *   node tools/bump_version.js --set 3.5.0+200
 *   node tools/bump_version.js --dry-run
 *
 * Riscrive SOLO la riga `version:` mantenendo il resto del file (UTF-8).
 */
"use strict";

const fs = require("fs");
const path = require("path");

const pubspecPath = path.join(__dirname, "..", "pubspec.yaml");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const setMatch = args.indexOf("--set");

let raw;
try {
  raw = fs.readFileSync(pubspecPath, "utf8");
} catch (e) {
  console.error("Impossibile leggere pubspec.yaml: " + e.message);
  process.exit(1);
}

const re = /^version:[ \t]*([0-9]+)\.([0-9]+)\.([0-9]+)(?:\+([0-9]+))?[ \t]*$/m;
const match = raw.match(re);
if (!match) {
  console.error("Riga `version:` non trovata o non valida in pubspec.yaml.");
  process.exit(1);
}

const oldLine = match[0];
let major = Number(match[1]);
let minor = Number(match[2]);
let patch = Number(match[3]);
let build = match[4] ? Number(match[4]) : 0;
const oldVersion = `${major}.${minor}.${patch}+${build}`;

if (setMatch !== -1) {
  const value = args[setMatch + 1];
  const sv = /^([0-9]+)\.([0-9]+)\.([0-9]+)(?:\+([0-9]+))?$/.exec(value || "");
  if (!sv) {
    console.error("Valore --set non valido. Esempio: --set 3.5.0+200");
    process.exit(1);
  }
  major = Number(sv[1]); minor = Number(sv[2]); patch = Number(sv[3]);
  build = sv[4] ? Number(sv[4]) : build + 1;
} else if (args.includes("--major")) {
  major += 1; minor = 0; patch = 0; build += 1;
} else if (args.includes("--minor")) {
  minor += 1; patch = 0; build += 1;
} else {
  patch += 1; build += 1;
}

const newLine = `version: ${major}.${minor}.${patch}+${build}`;
const newVersion = `${major}.${minor}.${patch}+${build}`;

if (newLine !== oldLine && !dryRun) {
  fs.writeFileSync(pubspecPath, raw.replace(oldLine, newLine), "utf8");
}

console.log(`${dryRun ? "[dry-run] " : ""}${oldVersion} -> ${newVersion}`);
console.log(`Changelog data.js: build: "v${newVersion}"`);
