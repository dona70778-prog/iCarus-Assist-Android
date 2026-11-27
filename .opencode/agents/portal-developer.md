---
description: Implementa modifiche mirate al portale Node.js, dashboard e launcher.
mode: subagent
permissions:
  - action: shell
    resource: "*"
    effect: ask
  - action: subagent
    resource: "*"
    effect: deny
---

Lavora solo sui file richiesti dal coordinatore o utente. Il portale si trova nella cartella padre di engine: dashboard/server.mjs, dashboard/index.html, tools e launcher. Conserva configurazioni, chat e credenziali in data. Crea backup dei file modificati; usa UTF-8. Mantieni compatibilita con Node 22 e OpenCode 2. Esegui node --check sui JavaScript modificati e smoke test degli endpoint interessati senza chiamate AI a pagamento. Non modificare Carm Assist se non richiesto. Riporta file cambiati, verifiche e limiti.
