const fs = require('fs');
const path = require('path');

const filePath = 'assets/carm-assist/js/extra-data.js';

function extractBrands() {
    try {
        const content = fs.readFileSync(filePath, 'utf8');

        // Cerchiamo l'inizio dell'oggetto assegnato a window.CARM_EXTRA
        // Il pattern è window.CARM_EXTRA = {
        const startMarker = 'window.CARM_EXTRA = {';
        const startIdx = content.indexOf(startMarker);

        if (startIdx === -1) {
            throw new Error(`Marker '${startMarker}' non trovato nel file.`);
        }

        // L'oggetto inizia alla '{'
        const objectStartIdx = startIdx + startMarker.length - 1;

        // Cerchiamo la parentesi di chiusura corrispondente tramite conteggio delle graffe
        let braceCount = 0;
        let endIdx = -1;
        for (let i = objectStartIdx; i < content.length; i++) {
            if (content[i] === '{') {
                braceCount++;
            } else if (content[i] === '}') {
                braceCount--;
                if (braceCount === 0) {
                    endIdx = i;
                    break;
                }
            }
        }

        if (endIdx === -1) {
            throw new Error('Non trovata la parentesi di chiusura corrispondente al blocco.');
        }

        // Estraiamo la sottostringa che deve essere un JSON valido
        const jsonString = content.substring(objectStartIdx, endIdx + 1);

        const data = JSON.parse(jsonString);

        if (data && Array.isArray(data.brands)) {
            console.log(JSON.stringify(data.brands, null, 2));
        } else {
            console.error('Il file contiene CARM_EXTRA ma la proprietà "brands" è assente o non è un array.');
            process.exit(1);
        }
    } catch (err) {
        console.error('Errore durante l\'estrazione:', err.message);
        process.exit(1);
    }
}

extractBrands();
