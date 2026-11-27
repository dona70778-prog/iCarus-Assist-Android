const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../carm-assist/js/data.js');

try {
    const content = fs.readFileSync(filePath, 'utf8');

    // We look for marca(...)
    // Argument 1: name
    // Argument 2: country
    // Argument 3: site
    // Argument 4: note
    // Argument 5: models (Array of m(...))
    
    // Since the file is a JS file, we can attempt to use a regex that 
    // finds the brand name and then counts the m(...) occurrences in the models array.
    
    // A simpler regex: find brand name and the models array.
    // The pattern: marca("NAME", "COUNTRY", "SITE", "NOTE", [MODELS], [CODES], [DOCS])
    // Note that the models array is the 5th argument.
    
    // We use a regex that captures the brand name and the models array.
    // This regex is designed to skip the first 4 arguments.
    const marcaRegex = /marca\s*\(\s*"(.*?)"\s*,\s*"(.*?)"\s*,\s*"(.*?)"\s*,\s*"(.*?)"\s*,\s*(\[[^\]]*?\])/g;

    let match;
    const brands = [];

    while ((match = marcaRegex.exec(content)) !== null) {
        const brandName = match[1];
        const modelsString = match[2];
        
        // Count 'm(' in the models string
        const modelCount = (modelsString.match(/m\s*\(/g) || []).length;
        brands.push({ name: brandName, count: modelCount });
    }

    console.log("--- Scan Results ---");
    const filtered = brands.filter(b => b.count < 5);
    if (filtered.length === 0) {
        console.log("No brands found with fewer than 5 models.");
    } else {
        console.log("Brands with fewer than 5 models:");
        filtered.forEach(b => {
            console.log(`- ${b.name}: ${b.count} models`);
        });
    }
} catch (err) {
    console.error("Error reading file:", err.message);
}
