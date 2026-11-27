const fs = require('fs');
const path = 'assets/carm-assist/js/data.js';

if (!fs.existsSync(path)) {
  console.error(`File not found: ${path}`);
  process.exit(1);
}

const content = fs.readFileSync(path, 'utf8');

// Regex per catturare le costanti che terminano con _MODELS.
// Usiamo [\s\S] per gestire le definizioni su più righe.
const regex = /const\s+([A-Z0-9_]+_MODELS)\s*=\s*(\[[\s\S]*?\]);/g;

let match;
const results = [];

while ((match = regex.exec(content)) !== null) {
  const varName = match[1];
  const arrayContent = match[2];
  
  // Estrazione della marca: assumiamo sia la prima parte del nome della costante.
  // Esempio: BOSCH_7000I_MODELS -> BOSCH
  const brand = varName.split('_')[0];

  // Estrazione degli elementi dell'array (stringhe tra virgolette).
  // Questa regex cattura il contenuto tra " o '
  const elements = arrayContent.match(/["'](.*?)["']/g) || [];
  const cleanedElements = elements.map(e => e.replace(/["']/g, ''));

  if (cleanedElements.length > 0) {
    results.push({
      brand: brand,
      variable: varName,
      models: cleanedElements
    });
  }
}

// Ordiniamo per marca per facilitare la lettura.
results.sort((a, b) => a.brand.localeCompare(b.brand));

console.log(JSON.stringify(results, null, 2));
