(function () {
  "use strict";

  const messages = {
  "Lingua": [
    "Language",
    "Idioma",
    "Langue",
    "Sprache"
  ],
  "Navigazione principale": [
    "Main navigation",
    "Navegación principal",
    "Navigation principale",
    "Hauptnavigation"
  ],
  "Home": [
    "Home",
    "Inicio",
    "Accueil",
    "Start"
  ],
  "Codici": [
    "Codes",
    "Códigos",
    "Codes",
    "Codes"
  ],
  "Manuali": [
    "Manuals",
    "Manuales",
    "Manuels",
    "Handbücher"
  ],
  "Scanner": [
    "Scanner",
    "Escáner",
    "Scanner",
    "Scanner"
  ],
  "Altro": [
    "More",
    "Más",
    "Plus",
    "Mehr"
  ],
  "ASSISTENZA TECNICA": [
    "TECHNICAL SUPPORT",
    "ASISTENCIA TÉCNICA",
    "ASSISTANCE TECHNIQUE",
    "TECHNISCHER SUPPORT"
  ],
  "Da dove iniziamo?": [
    "Where shall we start?",
    "¿Por dónde empezamos?",
    "Par où commencer ?",
    "Wo fangen wir an?"
  ],
  "Cerca un codice oppure scegli uno strumento.": [
    "Search for a code or choose a tool.",
    "Busca un código o elige una herramienta.",
    "Recherchez un code ou choisissez un outil.",
    "Suchen Sie einen Code oder wählen Sie ein Werkzeug."
  ],
  "Cerca nei codici errore": [
    "Search error codes",
    "Buscar códigos de error",
    "Rechercher des codes d’erreur",
    "Fehlercodes suchen"
  ],
  "Es. F.28, E01": [
    "E.g. F.28, E01",
    "P. ej. F.28, E01",
    "Ex. F.28, E01",
    "Z. B. F.28, E01"
  ],
  "Cerca": [
    "Search",
    "Buscar",
    "Rechercher",
    "Suchen"
  ],
  "Filtra per marca e modello": [
    "Filter by brand and model",
    "Filtrar por marca y modelo",
    "Filtrer par marque et modèle",
    "Nach Marke und Modell filtern"
  ],
  "Strumenti rapidi": [
    "Quick tools",
    "Herramientas rápidas",
    "Outils rapides",
    "Schnellzugriff"
  ],
  "Codici errore": [
    "Error codes",
    "Códigos de error",
    "Codes d’erreur",
    "Fehlercodes"
  ],
  "Trova il significato di un codice.": [
    "Find out what a code means.",
    "Averigua qué significa un código.",
    "Trouvez la signification d’un code.",
    "Finden Sie heraus, was ein Code bedeutet."
  ],
  "Guasti comuni": [
    "Common faults",
    "Averías comunes",
    "Pannes courantes",
    "Häufige Störungen"
  ],
  "Parti dal problema riscontrato.": [
    "Start with the problem you found.",
    "Empieza por el problema detectado.",
    "Partez du problème constaté.",
    "Gehen Sie vom festgestellten Problem aus."
  ],
  "Consulta i documenti del costruttore.": [
    "View the manufacturer’s documents.",
    "Consulta los documentos del fabricante.",
    "Consultez les documents du fabricant.",
    "Sehen Sie die Herstellerunterlagen ein."
  ],
  "Scansiona targhetta": [
    "Scan rating plate",
    "Escanear placa",
    "Scanner la plaque",
    "Typenschild scannen"
  ],
  "Identifica il modello da una foto.": [
    "Identify the model from a photo.",
    "Identifica el modelo con una foto.",
    "Identifiez le modèle à partir d’une photo.",
    "Ermitteln Sie das Modell anhand eines Fotos."
  ],
  "Catalogo apparecchi": [
    "Equipment catalogue",
    "Catálogo de equipos",
    "Catalogue des appareils",
    "Gerätekatalog"
  ],
  "Marche e modelli": [
    "Brands and models",
    "Marcas y modelos",
    "Marques et modèles",
    "Marken und Modelle"
  ],
  "Pompe di calore": [
    "Heat pumps",
    "Bombas de calor",
    "Pompes à chaleur",
    "Wärmepumpen"
  ],
  "Pompe di Calore": [
    "Heat pumps",
    "Bombas de calor",
    "Pompes à chaleur",
    "Wärmepumpen"
  ],
  "Modelli, codici e documentazione": [
    "Models, codes and documentation",
    "Modelos, códigos y documentación",
    "Modèles, codes et documentation",
    "Modelle, Codes und Dokumentation"
  ],
  "Cataloghi, supporto e informazioni.": [
    "Catalogues, support and information.",
    "Catálogos, asistencia e información.",
    "Catalogues, assistance et informations.",
    "Kataloge, Support und Informationen."
  ],
  "Cataloghi": [
    "Catalogues",
    "Catálogos",
    "Catalogues",
    "Kataloge"
  ],
  "Consulta tutte le schede dei costruttori": [
    "Browse all manufacturer profiles",
    "Consulta todas las fichas de fabricantes",
    "Consultez toutes les fiches des fabricants",
    "Alle Herstellerprofile ansehen"
  ],
  "Esplora i generatori a pompa di calore": [
    "Explore heat pump systems",
    "Explora los equipos con bomba de calor",
    "Découvrez les équipements à pompe à chaleur",
    "Wärmepumpensysteme ansehen"
  ],
  "Supporto tecnico": [
    "Technical support",
    "Asistencia técnica",
    "Assistance technique",
    "Technischer Support"
  ],
  "Sintomi, diagnosi e soluzioni": [
    "Symptoms, diagnosis and solutions",
    "Síntomas, diagnóstico y soluciones",
    "Symptômes, diagnostic et solutions",
    "Symptome, Diagnose und Lösungen"
  ],
  "Normative": [
    "Regulations",
    "Normativa",
    "Réglementation",
    "Vorschriften"
  ],
  "Riferimenti e riassunti per ambito": [
    "References and summaries by topic",
    "Referencias y resúmenes por tema",
    "Références et résumés par thème",
    "Verweise und Zusammenfassungen nach Thema"
  ],
  "Applicazione": [
    "Application",
    "Aplicación",
    "Application",
    "App"
  ],
  "Novità e aggiornamenti": [
    "What’s new and updates",
    "Novedades y actualizaciones",
    "Nouveautés et mises à jour",
    "Neuigkeiten und Updates"
  ],
  "Tutte le marche": [
    "All brands",
    "Todas las marcas",
    "Toutes les marques",
    "Alle Marken"
  ],
  "Tutti i modelli": [
    "All models",
    "Todos los modelos",
    "Tous les modèles",
    "Alle Modelle"
  ],
  "Qualsiasi gravità": [
    "Any severity",
    "Cualquier gravedad",
    "Toutes les gravités",
    "Alle Schweregrade"
  ],
  "Ricerca codici errore": [
    "Error code search",
    "Buscar códigos de error",
    "Recherche de codes d’erreur",
    "Fehlercodesuche"
  ],
  "Per codice, descrizione, causa o sintomo": [
    "By code, description, cause or symptom",
    "Por código, descripción, causa o síntoma",
    "Par code, description, cause ou symptôme",
    "Nach Code, Beschreibung, Ursache oder Symptom"
  ],
  "Es. F.28, E01, 501, pressione, accensione…": [
    "E.g. F.28, E01, 501…",
    "P. ej. F.28, E01, 501…",
    "Ex. F.28, E01, 501…",
    "Z. B. F.28, E01, 501…"
  ],
  "Bloccante": [
    "Lockout",
    "Bloqueante",
    "Bloquant",
    "Sperrend"
  ],
  "Media": [
    "Moderate",
    "Moderada",
    "Modérée",
    "Mittel"
  ],
  "Lieve": [
    "Minor",
    "Leve",
    "Mineure",
    "Gering"
  ],
  "Marca": [
    "Brand",
    "Marca",
    "Marque",
    "Marke"
  ],
  "Modello": [
    "Model",
    "Modelo",
    "Modèle",
    "Modell"
  ],
  "Modelli": [
    "Models",
    "Modelos",
    "Modèles",
    "Modelle"
  ],
  "Causa": [
    "Cause",
    "Causa",
    "Cause",
    "Ursache"
  ],
  "Diagnosi": [
    "Diagnosis",
    "Diagnóstico",
    "Diagnostic",
    "Diagnose"
  ],
  "Soluzione": [
    "Solution",
    "Solución",
    "Solution",
    "Lösung"
  ],
  "Ricambi": [
    "Spare parts",
    "Repuestos",
    "Pièces de rechange",
    "Ersatzteile"
  ],
  "Diagnosi, soluzione e ricambi per i problemi più frequenti": [
    "Diagnosis, solutions and spare parts for frequent problems",
    "Diagnóstico, soluciones y repuestos para las averías más frecuentes",
    "Diagnostic, solutions et pièces pour les pannes les plus fréquentes",
    "Diagnose, Lösungen und Ersatzteile für häufige Probleme"
  ],
  "Documenti e manuali": [
    "Documents and manuals",
    "Documentos y manuales",
    "Documents et manuels",
    "Dokumente und Handbücher"
  ],
  "Documenti": [
    "Documents",
    "Documentos",
    "Documents",
    "Dokumente"
  ],
  "Apri PDF": [
    "Open PDF",
    "Abrir PDF",
    "Ouvrir le PDF",
    "PDF öffnen"
  ],
  "Apri originale ↗": [
    "Open original ↗",
    "Abrir original ↗",
    "Ouvrir l’original ↗",
    "Original öffnen ↗"
  ],
  "Caricamento PDF…": [
    "Loading PDF…",
    "Cargando PDF…",
    "Chargement du PDF…",
    "PDF wird geladen…"
  ],
  "Anteprima PDF": [
    "PDF preview",
    "Vista previa del PDF",
    "Aperçu du PDF",
    "PDF-Vorschau"
  ],
  "Chiudi": [
    "Close",
    "Cerrar",
    "Fermer",
    "Schließen"
  ],
  "Normative e riferimenti": [
    "Regulations and references",
    "Normativa y referencias",
    "Réglementation et références",
    "Vorschriften und Verweise"
  ],
  "Cerca per parola: libretto, UNI 7129, gas, condensa, Ecobonus…": [
    "Search by keyword, e.g. UNI 7129…",
    "Busca por palabra clave, p. ej. UNI 7129…",
    "Recherchez par mot-clé, p. ex. UNI 7129…",
    "Nach Stichwort suchen, z. B. UNI 7129…"
  ],
  "Novità e build": [
    "Release notes",
    "Notas de versión",
    "Notes de version",
    "Versionshinweise"
  ],
  "Cronologia degli aggiornamenti applicati al sito e all'app — filtro per categoria": [
    "Website and app update history, with category filters",
    "Historial de actualizaciones del sitio y la aplicación, con filtros por categoría",
    "Historique des mises à jour du site et de l’application, filtrable par catégorie",
    "Updateverlauf für Website und App mit Kategoriefilter"
  ],
  "Riconoscimento targhetta": [
    "Rating plate recognition",
    "Reconocimiento de placa",
    "Reconnaissance de la plaque signalétique",
    "Typenschilderkennung"
  ],
  "Inquadra la targhetta di costruzione o il seriale per riconoscere marca, modello, potenza e anno": [
    "Frame the rating plate or serial number to identify the brand, model, output and year",
    "Encuadra la placa o el número de serie para identificar marca, modelo, potencia y año",
    "Cadrez la plaque signalétique ou le numéro de série pour identifier la marque, le modèle, la puissance et l’année",
    "Erfassen Sie das Typenschild oder die Seriennummer, um Marke, Modell, Leistung und Baujahr zu ermitteln"
  ],
  "MODELLO": [
    "MODEL",
    "MODELO",
    "MODÈLE",
    "MODELL"
  ],
  "Come inquadrare": [
    "How to frame the plate",
    "Cómo encuadrar la placa",
    "Comment cadrer la plaque",
    "Typenschild richtig erfassen"
  ],
  "Riempi la cornice con la targhetta, evita riflessi e mantieni il telefono parallelo.": [
    "Fill the frame with the plate, avoid reflections and hold the phone parallel to it.",
    "Llena el encuadre con la placa, evita reflejos y mantén el teléfono paralelo.",
    "Remplissez le cadre avec la plaque, évitez les reflets et gardez le téléphone parallèle.",
    "Füllen Sie den Rahmen mit dem Typenschild, vermeiden Sie Reflexionen und halten Sie das Handy parallel dazu."
  ],
  "Inquadra la targhetta": [
    "Frame the rating plate",
    "Encuadra la placa",
    "Cadrez la plaque",
    "Typenschild erfassen"
  ],
  "o carica una foto": [
    "or upload a photo",
    "o sube una foto",
    "ou importez une photo",
    "oder ein Foto hochladen"
  ],
  "Avvia fotocamera": [
    "Start camera",
    "Activar cámara",
    "Activer l’appareil photo",
    "Kamera starten"
  ],
  "Scansiona": [
    "Scan",
    "Escanear",
    "Scanner",
    "Scannen"
  ],
  "Carica foto": [
    "Upload photo",
    "Subir foto",
    "Importer une photo",
    "Foto hochladen"
  ],
  "Galleria": [
    "Gallery",
    "Galería",
    "Galerie",
    "Galerie"
  ],
  "Scatta foto": [
    "Take photo",
    "Hacer foto",
    "Prendre une photo",
    "Foto aufnehmen"
  ],
  "📝 Testo riconosciuto (modifica se necessario)": [
    "📝 Recognised text (edit if needed)",
    "📝 Texto reconocido (edítalo si es necesario)",
    "📝 Texte reconnu (modifiez-le si nécessaire)",
    "📝 Erkannter Text (bei Bedarf bearbeiten)"
  ],
  "Testo dalla fotocamera…": [
    "Text from camera…",
    "Texto de la cámara…",
    "Texte de l’appareil photo…",
    "Text aus der Kamera…"
  ],
  "Analizza testo corretto": [
    "Analyse edited text",
    "Analizar texto corregido",
    "Analyser le texte corrigé",
    "Korrigierten Text analysieren"
  ],
  "Copia testo": [
    "Copy text",
    "Copiar texto",
    "Copier le texte",
    "Text kopieren"
  ],
  "Copiato ✓": [
    "Copied ✓",
    "Copiado ✓",
    "Copié ✓",
    "Kopiert ✓"
  ],
  "Copia manuale": [
    "Copy manually",
    "Copiar manualmente",
    "Copier manuellement",
    "Manuell kopieren"
  ],
  "Testo manuale (alternativa)": [
    "Manual text (alternative)",
    "Texto manual (alternativa)",
    "Saisie manuelle (autre méthode)",
    "Manuelle Texteingabe (Alternative)"
  ],
  "Incolla o digita qui il testo della targhetta…": [
    "Paste or type the plate text here…",
    "Pega o escribe aquí el texto de la placa…",
    "Collez ou saisissez ici le texte de la plaque…",
    "Text des Typenschilds hier einfügen oder eingeben…"
  ],
  "Analizza testo": [
    "Analyse text",
    "Analizar texto",
    "Analyser le texte",
    "Text analysieren"
  ],
  "Il riconoscimento è indicativo: verifica sempre i dati sul manuale e sulla targhetta originale.": [
    "Recognition is for guidance. Always check the manual and the original plate.",
    "El reconocimiento es orientativo. Comprueba siempre el manual y la placa original.",
    "La reconnaissance est indicative. Vérifiez toujours le manuel et la plaque d’origine.",
    "Die Erkennung dient zur Orientierung. Prüfen Sie immer das Handbuch und das Original-Typenschild."
  ],
  "La fotocamera mostra una cornice guida: riempi la cornice con la targhetta. Il riconoscimento avviene sul telefono, anche senza internet.": [
    "Fit the plate inside the camera guide. Recognition runs on the phone, even offline.",
    "Coloca la placa dentro de la guía. El reconocimiento se realiza en el teléfono, incluso sin internet.",
    "Placez la plaque dans le cadre. La reconnaissance s’effectue sur le téléphone, même hors ligne.",
    "Platzieren Sie das Typenschild im Kamerarahmen. Die Erkennung erfolgt auch offline auf dem Handy."
  ],
  "Dati riconosciuti": [
    "Recognised data",
    "Datos reconocidos",
    "Données reconnues",
    "Erkannte Daten"
  ],
  "Numero seriale": [
    "Serial number",
    "Número de serie",
    "Numéro de série",
    "Seriennummer"
  ],
  "Potenza": [
    "Output",
    "Potencia",
    "Puissance",
    "Leistung"
  ],
  "Potenza nominale da catalogo": [
    "Rated output from catalogue",
    "Potencia nominal del catálogo",
    "Puissance nominale du catalogue",
    "Nennleistung laut Katalog"
  ],
  "Anno di costruzione": [
    "Year of manufacture",
    "Año de fabricación",
    "Année de fabrication",
    "Baujahr"
  ],
  "Anno di costruzione da matricola": [
    "Year of manufacture from serial number",
    "Año de fabricación según número de serie",
    "Année de fabrication d’après le numéro de série",
    "Baujahr laut Seriennummer"
  ],
  "Non rilevata": [
    "Not detected",
    "No detectada",
    "Non détectée",
    "Nicht erkannt"
  ],
  "non rilevata": [
    "Not detected",
    "No detectada",
    "Non détectée",
    "Nicht erkannt"
  ],
  "Non rilevato": [
    "Not detected",
    "No detectado",
    "Non détecté",
    "Nicht erkannt"
  ],
  "Nessun testo da analizzare.": [
    "No text to analyse.",
    "No hay texto que analizar.",
    "Aucun texte à analyser.",
    "Kein Text zur Analyse vorhanden."
  ],
  "Nessun testo rilevato. Riprova o usa il campo Testo manuale.": [
    "No text detected. Try again or enter the text manually.",
    "No se ha detectado texto. Inténtalo de nuevo o introdúcelo manualmente.",
    "Aucun texte détecté. Réessayez ou saisissez le texte manuellement.",
    "Kein Text erkannt. Erneut versuchen oder den Text manuell eingeben."
  ],
  "Analisi completata. Puoi correggere il testo e analizzarlo di nuovo.": [
    "Analysis complete. You can edit the text and analyse it again.",
    "Análisis completo. Puedes corregir el texto y volver a analizarlo.",
    "Analyse terminée. Vous pouvez corriger le texte et le réanalyser.",
    "Analyse abgeschlossen. Sie können den Text korrigieren und erneut analysieren."
  ],
  "Impossibile analizzare la foto. Riprova.": [
    "Could not analyse the photo. Try again.",
    "No se pudo analizar la foto. Inténtalo de nuevo.",
    "Impossible d’analyser la photo. Réessayez.",
    "Das Foto konnte nicht analysiert werden. Versuchen Sie es erneut."
  ],
  "Tocca per vedere codici errore e manuali.": [
    "Tap to see error codes and manuals.",
    "Toca para ver códigos de error y manuales.",
    "Touchez pour voir les codes d’erreur et les manuels.",
    "Tippen Sie, um Fehlercodes und Handbücher zu sehen."
  ],
  "Tocca per vedere tutti i modelli, codici e manuali.": [
    "Tap to see all models, codes and manuals.",
    "Toca para ver todos los modelos, códigos y manuales.",
    "Touchez pour voir tous les modèles, codes et manuels.",
    "Tippen Sie, um alle Modelle, Codes und Handbücher zu sehen."
  ],
  "Esplora": [
    "Explore",
    "Explorar",
    "Explorer",
    "Entdecken"
  ],
  "Marche": [
    "Brands",
    "Marcas",
    "Marques",
    "Marken"
  ],
  "Strumenti": [
    "Tools",
    "Herramientas",
    "Outils",
    "Werkzeuge"
  ],
  "Scanner targhetta": [
    "Rating plate scanner",
    "Escáner de placas",
    "Scanner de plaques",
    "Typenschildscanner"
  ],
  "Ricerca rapida": [
    "Quick search",
    "Búsqueda rápida",
    "Recherche rapide",
    "Schnellsuche"
  ],
  "Caldaie murali e scaldacqua": [
    "Wall-mounted boilers and water heaters",
    "Calderas murales y calentadores de agua",
    "Chaudières murales et chauffe-eau",
    "Wandheizkessel und Wassererhitzer"
  ],
  "Modelli:": [
    "Models:",
    "Modelos:",
    "Modèles :",
    "Modelle:"
  ],
  "Causa:": [
    "Cause:",
    "Causa:",
    "Cause :",
    "Ursache:"
  ],
  "Causa probabile:": [
    "Likely cause:",
    "Causa probable:",
    "Cause probable :",
    "Wahrscheinliche Ursache:"
  ],
  "Intervento:": [
    "Action:",
    "Intervención:",
    "Intervention :",
    "Maßnahme:"
  ],
  "Nessun codice archiviato.": [
    "No codes in the catalogue.",
    "No hay códigos en el catálogo.",
    "Aucun code dans le catalogue.",
    "Keine Codes im Katalog."
  ],
  "Nessun documento collegato.": [
    "No linked documents.",
    "No hay documentos vinculados.",
    "Aucun document associé.",
    "Keine verknüpften Dokumente."
  ],
  "Vedi tutti i documenti della marca": [
    "See all documents for this brand",
    "Ver todos los documentos de la marca",
    "Voir tous les documents de la marque",
    "Alle Dokumente der Marke anzeigen"
  ],
  "modelli": [
    "models",
    "modelos",
    "modèles",
    "Modelle"
  ],
  "codici": [
    "codes",
    "códigos",
    "codes",
    "Codes"
  ],
  "pompe": [
    "pumps",
    "bombas",
    "pompes",
    "Pumpen"
  ],
  "Apertura fotocamera…": [
    "Opening camera…",
    "Abriendo cámara…",
    "Ouverture de l’appareil photo…",
    "Kamera wird geöffnet…"
  ],
  "Apertura fotocamera di sistema…": [
    "Opening system camera…",
    "Abriendo la cámara del sistema…",
    "Ouverture de l’appareil photo système…",
    "Systemkamera wird geöffnet…"
  ],
  "Apertura galleria…": [
    "Opening gallery…",
    "Abriendo galería…",
    "Ouverture de la galerie…",
    "Galerie wird geöffnet…"
  ],
  "Riconoscimento in corso…": [
    "Recognising text…",
    "Reconociendo texto…",
    "Reconnaissance du texte…",
    "Text wird erkannt…"
  ],
  "Riconoscimento completato.": [
    "Recognition complete.",
    "Reconocimiento completado.",
    "Reconnaissance terminée.",
    "Erkennung abgeschlossen."
  ],
  "Nessuna foto scattata.": [
    "No photo taken.",
    "No se hizo ninguna foto.",
    "Aucune photo prise.",
    "Kein Foto aufgenommen."
  ],
  "Nessuna foto selezionata.": [
    "No photo selected.",
    "No se seleccionó ninguna foto.",
    "Aucune photo sélectionnée.",
    "Kein Foto ausgewählt."
  ],
  "Fotocamera pronta. Riempi la cornice con la targhetta.": [
    "Camera ready. Fit the plate in the frame.",
    "Cámara lista. Encuadra la placa.",
    "Appareil photo prêt. Cadrez la plaque.",
    "Kamera bereit. Erfassen Sie das Typenschild im Rahmen."
  ],
  "Fotocamera attiva. Inquadra la targhetta e premi Scansiona.": [
    "Camera on. Frame the plate and select Scan.",
    "Cámara activa. Encuadra la placa y pulsa Escanear.",
    "Appareil photo actif. Cadrez la plaque et appuyez sur Scanner.",
    "Kamera aktiv. Erfassen Sie das Typenschild und tippen Sie auf Scannen."
  ],
  "Permesso fotocamera negato. Puoi caricare una foto o usare il testo manuale.": [
    "Camera permission denied. Upload a photo or enter the text manually.",
    "Permiso de cámara denegado. Sube una foto o introduce el texto manualmente.",
    "Accès à l’appareil photo refusé. Importez une photo ou saisissez le texte manuellement.",
    "Kamerazugriff verweigert. Laden Sie ein Foto hoch oder geben Sie den Text manuell ein."
  ],
  "Nessun fotogramma disponibile.": [
    "No frame available.",
    "No hay ningún fotograma disponible.",
    "Aucune image disponible.",
    "Kein Kamerabild verfügbar."
  ],
  "Immagine non valida. Scegli un’altra foto.": [
    "Invalid image. Choose another photo.",
    "Imagen no válida. Elige otra foto.",
    "Image non valide. Choisissez une autre photo.",
    "Ungültiges Bild. Wählen Sie ein anderes Foto."
  ],
  "La foto non è disponibile. Scegline un’altra.": [
    "Photo unavailable. Choose another one.",
    "La foto no está disponible. Elige otra.",
    "Photo indisponible. Choisissez-en une autre.",
    "Das Foto ist nicht verfügbar. Wählen Sie ein anderes."
  ],
  "Testo letto, ma nessun dato riconosciuto: controlla il testo qui sotto o inseriscilo a mano.": [
    "No data recognised. Check the text below or enter it manually.",
    "No se reconocieron datos. Comprueba el texto de abajo o introdúcelo manualmente.",
    "Aucune donnée reconnue. Vérifiez le texte ci-dessous ou saisissez-le manuellement.",
    "Keine Daten erkannt. Prüfen Sie den Text unten oder geben Sie ihn manuell ein."
  ],
  "Banca dati per tecnici, installatori e manutentori di caldaie murali e scaldacqua. I dati sono a scopo informativo e vanno sempre verificati sui manuali originali dei costruttori.": [
    "Reference for technicians, installers and service staff working on wall-mounted boilers and water heaters. Always verify the information in the manufacturer’s original manuals.",
    "Base de datos para técnicos, instaladores y mantenedores de calderas murales y calentadores de agua. Comprueba siempre la información en los manuales originales del fabricante.",
    "Base de données pour les techniciens, installateurs et agents de maintenance des chaudières murales et chauffe-eau. Vérifiez toujours les informations dans les manuels d’origine du fabricant.",
    "Nachschlagewerk für Fachkräfte für Wandheizkessel und Wassererhitzer. Prüfen Sie die Angaben stets anhand der Originalhandbücher der Hersteller."
  ]
};
  const languages = { it: "Italiano", en: "English", es: "Español", fr: "Français", de: "Deutsch" };
  const catalogue = window.CarusCatalogueLanguage;
  const translatedLanguages = ["en", "es", "fr", "de"];
  const storageKey = "carus-assist-language";
  const translatedAttributes = ["placeholder", "aria-label", "title"];
  const previousText = new WeakMap();
  const previousAttributes = new WeakMap();
  let language = "it";
  try {
    const saved = localStorage.getItem(storageKey);
    if (Object.hasOwn(languages, saved)) language = saved;
  } catch (_) {
    // Language selection also works when storage is disabled.
  }

  const numberedMessages = [
    [/^(\d+) marche · caldaie e scaldacqua$/, ["$1 brands · boilers and water heaters", "$1 marcas · calderas y calentadores", "$1 marques · chaudières et chauffe-eau", "$1 Marken · Heizkessel und Wassererhitzer"]],
    [/^Versione (v[\d.]+)$/, ["Version $1", "Versión $1", "Version $1", "Version $1"]],
    [/^Novità della versione (v[\d.]+)$/, ["What’s new in $1", "Novedades de $1", "Nouveautés de $1", "Neuigkeiten in $1"]],
    [/^(\d+) risultato\/i$/, ["$1 results", "$1 resultados", "$1 résultats", "$1 Ergebnisse"]],
    [/^(\d+) normativa\/e$/, ["$1 references", "$1 referencias", "$1 références", "$1 Verweise"]],
    [/^(\d+) costruttori$/, ["$1 manufacturers", "$1 fabricantes", "$1 fabricants", "$1 Hersteller"]],
    [/^(\d+) marche · (\d+) guasti comuni · interventi su apparecchi a gas solo da personale abilitato \(DM 37\/08\) · loghi dei rispettivi proprietari$/, [
      "$1 brands · $2 common faults · gas appliances must be serviced by qualified personnel under Italian DM 37/08 · logos belong to their respective owners",
      "$1 marcas · $2 averías comunes · solo personal cualificado puede intervenir en equipos de gas según el DM 37/08 italiano · logotipos de sus respectivos propietarios",
      "$1 marques · $2 pannes courantes · interventions sur les appareils à gaz réservées aux professionnels habilités selon le DM 37/08 italien · logos de leurs propriétaires respectifs",
      "$1 Marken · $2 häufige Störungen · Arbeiten an Gasgeräten nur durch zugelassenes Fachpersonal gemäß italienischem DM 37/08 · Logos gehören ihren jeweiligen Inhabern"
    ]]
  ];

  function translate(source) {
    source = String(source ?? "");
    if (language === "it") return source;
    const index = translatedLanguages.indexOf(language);
    const key = source.trim();
    const entry = Object.hasOwn(messages, key) ? messages[key] : catalogue[key];
    let result = entry?.[index] ?? key;
    if (result === key) {
      const entry = numberedMessages.find(([pattern]) => pattern.test(key));
      if (entry) result = key.replace(entry[0], entry[1][index]);
    }
    return source.replace(key, () => result);
  }

  function original(previous, current) {
    return previous && previous.displayed === current ? previous.source : current;
  }

  function localizeText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest("script, style, svg, textarea, #ocrRaw, .language-picker")) return;
    const current = node.data;
    const source = original(previousText.get(node), current);
    const displayed = translate(source);
    if (displayed === current) return;
    // An option without a value uses its label as the submitted value.
    if (parent.tagName === "OPTION" && !parent.hasAttribute("value")) parent.value = parent.textContent;
    previousText.set(node, { source, displayed });
    node.data = displayed;
  }

  function localizeAttributes(element) {
    const previous = previousAttributes.get(element) || {};
    for (const attribute of translatedAttributes) {
      const current = element.getAttribute(attribute);
      if (current === null) {
        delete previous[attribute];
        continue;
      }
      const source = original(previous[attribute], current);
      const displayed = translate(source);
      if (displayed === current) continue;
      previous[attribute] = { source, displayed };
      previousAttributes.set(element, previous);
      element.setAttribute(attribute, displayed);
    }
  }

  function localizeTree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      localizeText(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    localizeAttributes(root);
    root.querySelectorAll("[placeholder], [aria-label], [title]").forEach(localizeAttributes);
    const textNodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (textNodes.nextNode()) localizeText(textNodes.currentNode);
  }

  function updateDocument() {
    document.documentElement.lang = language;
    document.title = "iCarus Assist — " + translate("Caldaie murali e scaldacqua");
  }

  function selectorHtml() {
    const options = Object.entries(languages).map(([code, label]) =>
      '<option value="' + code + '" lang="' + code + '"' + (code === language ? " selected" : "") + '>' + label + '</option>'
    ).join("");
    return '<select class="language-picker" aria-label="Lingua" title="Lingua">' + options + '</select>';
  }

  document.addEventListener("change", function (event) {
    const picker = event.target;
    if (!picker.matches(".language-picker") || !Object.hasOwn(languages, picker.value)) return;
    language = picker.value;
    try { localStorage.setItem(storageKey, language); } catch (_) {}
    updateDocument();
    localizeTree(document.body);
    document.querySelector('#q, #nq')?.dispatchEvent(new Event('input'));
  });

  // Routes and scanner callbacks replace portions of the interface asynchronously.
  new MutationObserver(function (records) {
    for (const record of records) {
      if (record.type === "attributes") localizeAttributes(record.target);
      else if (record.type === "characterData") localizeText(record.target);
      else record.addedNodes.forEach(localizeTree);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: translatedAttributes
  });

  updateDocument();
  window.CarusLanguage = {
    selectorHtml,
    translate,
    current: () => language,
    searchText: (values) => values.map(value => value + " " + translate(value)).join(" ").toLocaleLowerCase(language)
  };
})();
