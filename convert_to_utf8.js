const fs = require('fs');
const path = 'models_list.json';
const outPath = 'models_list_utf8.json';

function convert() {
  try {
    const buffer = fs.readFileSync(path);
    
    // Verifichiamo se c'è un BOM (Byte Order Mark) per UTF-16
    // UTF-16 LE BOM è 0xFF 0xFE
    const hasLEBOM = buffer[0] === 0xFF && buffer[1] === 0xFE;
    // UTF-16 BE BOM è 0xFE 0xFF
    const hasBEBOM = buffer[0] === 0xFE && buffer[1] === 0xFF;

    let content;
    if (hasLEBOM) {
      console.log('Detected UTF-16LE BOM. Converting...');
      content = buffer.toString('utf16le');
    } else if (hasBEBOM) {
      console.log('Detected UTF-16BE BOM. Converting...');
      content = buffer.toString('utf16be');
    } else {
      // Se non c'è BOM, proviamo a leggere come utf8, 
      // ma se contiene null byte, è quasi certamente UTF-16 senza BOM
      content = buffer.toString('utf8');
      if (content.includes('\u0000')) {
        console.log('No BOM found but null bytes detected. Trying utf16le...');
        content = buffer.toString('utf16le');
      }
    }

    // Rimuoviamo eventuali caratteri residui se necessario, ma toString() di solito basta
    fs.writeFileSync(outPath, content, 'utf8');
    console.log(`Successfully converted to ${outPath}`);
  } catch (err) {
    console.error('Conversion failed:', err.message);
    process.exit(1);
  }
}

convert();
