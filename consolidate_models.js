const fs = require('fs');
const path = 'models_list.json';

if (!fs.existsSync(path)) {
  console.error(`File not found: ${path}`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(path, 'utf8'));

const consolidated = {};

data.forEach(entry => {
  const brand = entry.brand;
  const models = entry.models;

  if (!consolidated[brand]) {
    consolidated[brand] = new Set();
  }

  models.forEach(model => {
    consolidated[brand].add(model);
  });
});

// Convert Sets back to Arrays for JSON output
const finalResult = {};
Object.keys(consolidated).forEach(brand => {
  finalResult[brand] = Array.from(consolidated[brand]).sort();
});

console.log(JSON.stringify(finalResult, null, 2));
