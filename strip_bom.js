const fs = require('fs');
const path = 'models_list.json';
const outPath = 'models_list_fixed.json';

function stripBOM() {
  try {
    let content = fs.readFileSync(path, 'utf8');
    
    // Remove BOM if present
    if (content.startsWith('\ufeff')) {
      console.log('BOM detected at start of file. Stripping...');
      content = content.substring(1);
    }
    
    fs.writeFileSync(outPath, content, 'utf8');
    console.log(`Fixed file saved to ${outPath}`);
  } catch (err) {
    console.error('Failed to strip BOM:', err.message);
    process.exit(1);
  }
}

stripBOM();
