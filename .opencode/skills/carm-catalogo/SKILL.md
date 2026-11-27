---
name: carm-catalogo
description: Aggiorna le lacune del catalogo da fonti ufficiali, una marca alla volta.
---

Segui AGENTS.md: backup esterno, UTF-8, fonti verificate, letture mirate. Individua i percorsi reali; non presumere che gli script del workspace originario siano presenti.

Lavora su una marca o un piccolo gruppo di lacune alla volta. Se disponibile, esegui tools/catalog_state.js --brand "Marca" --gaps-only; altrimenti cerca soltanto la marca nei dati. Non stampare l'intero catalogo. Nessuna lacuna rilevata non dimostra completezza rispetto ai manuali esterni.
Usa manuali ufficiali verificati, preferendo italiano; riporta URL, pagina, lingua e data. Bosch: art1/art2/art20; escludi art4/art19. Non inventare codici per apparecchi senza display.
Mantieni lo schema esistente: nuove marche in brands[], estensioni in updates[]. Cerca prima il codice esistente e modifica quel blocco; deduplica documenti per PDF/titolo. Non riscrivere data.js in massa.
Svolgi ricerca e applicazione in sequenza; delega soltanto se richiesto esplicitamente. Ricerca sola = proposta; applica soltanto le integrazioni richieste.
Per modifiche app consulta docs/context/build.md: changelog prima di sync/build, controlli JS/dati, verifica delle lacune trattate, artefatti. Riporta fonti, lacune residue e verifiche effettive.
