// auto-audit.js — Script per l'audit automatico (bug-hunter, data-scout, release-guard)
// Legge brands_output.json e confronta con data.js / extra-data.js

const fs = require('fs');
const path = require('path');

const BASE_DIR = 'C:\\Users\\dona7\\OneDrive\\Desktop\\Opencode\\opencode-portal-main\\engine';
const DATA_JSON = path.join(BASE_DIR, 'carm-assist', 'brands_output.json');
const DATA_JS = path.join(BASE_DIR, 'carm-assist', 'js', 'data.js');
const EXTRA_DATA_JS = path.join(BASE_DIR, 'carm-assist', 'js', 'extra-data.js');

function loadJSON(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (e) {
    console.error('Errore nel caricamento di ' + filePath + ':', e.message);
    return null;
  }
}

function loadJS(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const match = content.match(/const data = \{[\s\S]*?\};/);
    if (match) {
      return JSON.parse(match[1]);
    }
    return null;
  } catch (e) {
    console.error('Errore nel caricamento di ' + filePath + ':', e.message);
    return null;
  }
}

function slug(nome) {
  return nome
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function parseBrand(data) {
  return {
    nome: data.nome,
    paese: data.paese,
    sito: data.sito,
    note: data.note,
    models: data.models || [],
    codes: data.codes || [],
    documents: data.documents || [],
    logo: data.logo || ''
  };
}

function checkDataJS(brand) {
  const data = loadJS(DATA_JS);
  if (!data) return { error: 'Impossibile leggere data.js' };
  const brandData = data.find(b => b.id === slug(brand.nome));
  if (!brandData) return { found: false };
  return { found: true, models: brandData.models, codes: brandData.codes };
}

function checkExtraData(brand) {
  const data = loadJS(EXTRA_DATA_JS);
  if (!data) return { error: 'Impossibile leggere extra-data.js' };
  const brandData = data.find(b => b.id === slug(brand.nome));
  if (!brandData) return { found: false };
  return { found: true, models: brandData.models, codes: brandData.codes };
}

function main() {
  console.log('=== CARM ASSIST AUTO-AUDIT ===');
  console.log('Lettura di brands_output.json:', DATA_JSON);
  const brands = loadJSON(DATA_JSON);
  if (!brands) {
    console.error('Fallo: impossibile caricare brands_output.json');
    process.exit(1);
  }
  console.log('Brand trovati in brands_output.json:', brands.length);

  const results = [];
  for (const brand of brands) {
    const parsed = parseBrand(brand);
    const inDataJS = checkDataJS(parsed);
    const inExtraData = checkExtraData(parsed);
    results.push({ brand: parsed, inDataJS, inExtraData });
  }

  console.log('\n--- Riepilogo per brand ---');
  for (const r of results) {
    const nome = r.brand.nome;
    const inDataJS = r.inDataJS;
    const inExtraData = r.inExtraData;
    if (inDataJS.found) {
      console.log('✓ ' + nome + ' — presente in data.js');
    } else {
      console.log('✗ ' + nome + ' — NON trovato in data.js');
    }
    if (inExtraData.found) {
      console.log('  ✓ presente in extra-data.js');
    } else {
      console.log('  ✗ NON trovato in extra-data.js');
    }
  }

  const report = {
    brands: results.map(r => ({
      nome: r.brand.nome,
      paese: r.brand.paese,
      models: r.brand.models.map(m => m.nome),
      codes: r.brand.codes.map(c => c.codice),
      inDataJS: r.inDataJS.found,
      inExtraData: r.inExtraData.found
    }))
  };
  console.log('\n--- Report JSON ---');
  console.log(JSON.stringify(report, null, 2));
}

main();
