const fs = require('fs');

try {
  const data = JSON.parse(fs.readFileSync('models_list.json', 'utf8'));

  const brands = {};
  data.forEach(item => {
    if (!brands[item.brand]) {
      brands[item.brand] = [];
    }
    if (item.models && Array.isArray(item.models)) {
      brands[item.brand].push(...item.models);
    }
  });

  // Deduplicate models within each brand
  for (const brand in brands) {
    brands[brand] = [...new Set(brands[brand])];
  }

  console.log(JSON.stringify(brands, null, 2));
} catch (err) {
  console.error('Error:', err.message);
  process.exit(1);
}
