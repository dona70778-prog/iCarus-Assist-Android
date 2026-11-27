const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'assets/carm-assist/js/extra-data.js');
const content = fs.readFileSync(filePath, 'utf8');

const startIdx = content.indexOf('{');
const endIdx = content.lastIndexOf('}');

if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    console.error("Could not find the object in extra-data.js");
    process.exit(1);
}

const jsonString = content.substring(startIdx, endIdx + 1);
console.log("--- DEBUG START ---");
console.log("Extracted string length:", jsonString.length);
console.log("Extracted string (first 100 chars):", jsonString.substring(0, 100));
console.log("Extracted string (last 100 chars):", jsonString.substring(jsonString.length - 100));
console.log("--- DEBUG END ---");

try {
    const data = eval(`(${jsonString})`);
    console.log("Successfully parsed object.");
} catch (err) {
    console.error("Error during eval:", err);
}
