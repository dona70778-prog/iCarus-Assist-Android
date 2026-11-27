# iCarus Assist — Struttura del Menu (v3.4.x)

> Documento di specifica: menu a tendina, tasti rapidi/combinazioni, restyling completo.
> **Non ancora applicato** — da implementare in `app.js` + `style.css`.

---

## 1. Menu a tendina (Dropdown principale)

Posizionato nell'header, icona ☰ (hamburger). Apertura: tap o swipe-down.

### Struttura gerarchica

```
☰ MENU PRINCIPALE
│
├── 🔍 CERCA
│   ├── Cerca per marca
│   ├── Cerca per modello
│   ├── Cerca per codice errore
│   └── Ricerca libera (testo)
│
├── 📖 CATALOGO
│   ├── Tutte le marche (A–Z)
│   ├── Marche con più modelli
│   └── Marche in ordine di codici
│
├── ⚠️ CODICI & GUASTI
│   ├── Elenco tutti i codici
│   ├── Codici per marca
│   ├── Guasti comuni (per gravità)
│   │   ├── Lieve
│   │   ├── Media
│   │   └── Bloccante
│   └── Soluzioni guidate
│
├── 📄 MANUALI PDF
│   ├── Manuali in italiano
│   ├── Apri da cache locale
│   └── Cerca manuale online
│
├── 📷 SCANNER TARGHETTA
│   ├── Fotocamera (live)
│   ├── Galleria (foto esistente)
│   └── Testo manuale (digitazione)
│
├── ⚙️ IMPOSTAZIONI
│   ├── Permessi (camera, storage)
│   ├── Lingua (IT / EN)
│   ├── Tema (scuro / chiaro / auto)
│   └── Info & versione
│
└── ℹ️ APROPOS
    ├── Versione e changelog
    ├── Autori e licenza
    └── Contatto / feedback
```

### Comportamento del dropdown
- **Apertura**: tap su ☰ → pannello scorrevole dall'alto (slide-down, 300ms ease-out)
- **Chiusura**: tap fuori dal pannello o tap su ☰ di nuovo
- **Sottosezioni**: ogni voce con ▸ si espande inline (accordion) con animazione 200ms
- **Stato attivo**: l'elemento corrente è evidenziato con accent bar sinistra (3px, colore seed)
- **Accessibilità**: `aria-expanded`, `role="menu"`, focus trap quando aperto

---

## 2. Tasti rapidi e combinazioni

### 2.1 Tastiera (tablet / desktop / Chromebook)

| Combinazione | Azione |
|---|---|
| `/` | Apre la barra di ricerca (focus) |
| `Esc` | Chiude dropdown / modale / scanner |
| `↑` / `↓` | Naviga nel menu a tendina (voce per voce) |
| `Enter` | Seleziona la voce attiva nel menu |
| `Ctrl + K` | Cerca rapida (overlay) |
| `Ctrl + S` | Salva/scarica PDF corrente |
| `Ctrl + P` | Anteprima stampa (PDF in viewer) |
| `Alt + 1..9` | Vai direttamente alla sezione N del menu |
| `Tab` | Cycles through focusable elements nel pannello aperto |

### 2.2 Gesture (touch, Android)

| Gestual | Azione |
|---|---|
| **Tap singolo** su ☰ | Apri/chiudi menu principale |
| **Swipe-down** dall'header | Apri menu principale |
| **Pinch-in** su PDF | Zoom in (max 3×) |
| **Pinch-out** su PDF | Zoom out (min 1×) |
| **Doppio tap** su PDF | Inverti zoom (1× ↔ 2×) |
| **Swipe-left** su pagina PDF | Pagina successiva |
| **Swipe-right** su pagina PDF | Pagina precedente |
| **Long-press** su risultato ricerca | Copia link / condividi |
| **Doppio tap** su targhetta (scanner) | Ricalibra crop automaticamente |

### 2.3 Combinazioni avanzate

| Sequenza | Azione |
|---|---|
| `Ctrl + K` → digita marca → `Enter` | Vai alla scheda della marca |
| `Ctrl + K` → digita codice (es. E01) → `Enter` | Vai al dettaglio del codice |
| Swipe-down (menu) → tap "Scanner" → tap "Fotocamera" | Apri scanner live in un tap dal menu |
| Doppio-tap su PDF + pinch-in | Zoom rapido a 2× senza gesture separata |

---

## 3. Restyling completo

### 3.1 Palette colori (Material 3, dark-first)

```css
:root {
  --bg-primary:    #0B1220;   /* fondoscaffold */
  --bg-surface:    #141C2E;   /* card / panel */
  --bg-elevated:   #1D273A;   /* hover / active */
  --accent:        #1F6FEB;   /* seed color, bottoni primari */
  --accent-dim:    #1549A0;   /* accent attenuato */
  --text-primary:  #E8EDF5;   /* testo principale */
  --text-secondary:#9AA3B8;   /* testo mutato */
  --text-muted:    #6B7590;   /* testo molto tenue */
  --border-subtle: #2A3348;   /* bordi sottili */
  --success:       #34C759;   /* stato OK / trovato */
  --warning:      #F5A623;   /* attenzione / media gravità */
  --danger:       #E04848;   /* errore / bloccante */
  --overlay-bg:   rgba(11,18,32,0.92); /* backdrop modale */
}
```

### 3.2 Tipografia

| Elemento | Font | Peso | Dimensione |
|---|---|---|---|
| Header / Titolo app | `Outfit` (Material 3) | 600 | 1.25rem |
| Sezione menu | `Outfit` | 500 | 1rem |
| Corpo testo | `Roboto` | 400 | 0.9rem |
| Badge / Tag | `Roboto Mono` | 500 | 0.75rem |
| Codice errore | `Roboto Mono` | 600 | 0.85rem |

### 3.3 Layout principale (Scaffold)

```
┌─────────────────────────────────────┐
│  [☰]  iCarus Assist    [🔍] [⚙️]   │  ← Header (56px, sticky)
├─────────────────────────────────────┤
│                                     │
│         CONTENUTO PRINCIPALE        │  ← Area scrollabile
│         (catalogo / scheda /        │
│          scanner / PDF viewer)      │
│                                     │
├─────────────────────────────────────┤
│  [Barra azioni: 🔍 Cerca | 📷 Scan] │  ← Bottom bar (56px, sticky)
└─────────────────────────────────────┘
```

### 3.4 Componenti ri-stilati

| Componente | Modifica |
|---|---|
| **Header** | Sfondo `--bg-surface`, icona ☰ a sinistra, titolo centrato, 🔍 e ⚙️ a destra. Altezza 56px, padding 12px. |
| **Dropdown menu** | Pannello slide-down, sfondo `--bg-elevated`, border-bottom `--border-subtle`. Ogni voce: padding 10px, gap 4px tra voci. Sottosezioni indented 16px. |
| **Card scheda marca** | Sfondo `--bg-surface`, border-radius 12px, padding 16px. Header con nome marca + badge modello. |
| **Codice errore** | Badge mono-spaced, colore per gravità (lieve=success, media=warning, bloccante=danger). |
| **Scanner** | Cornice verde (`--success`) quando targhetta rilevata, rossa (`--danger`) se non. Overlay con istruzioni. |
| **PDF viewer** | Sfondo `--bg-primary`, toolbar superiore (zoom, pagina, download). Zoom gesture pinch. |
| **Barra inferiore** | Sticky, sfondo `--bg-surface`. Due bottoni: 🔍 Cerca e 📷 Scanner. |

### 3.5 Animazioni

| Elemento | Animazione |
|---|---|
| Menu apertura | `translateY(0→100%)`, 280ms, `cubic-bezier(0.4, 0, 0.2, 1)` |
| Menu chiusura | `translateY(100%→0)`, 220ms, ease-in |
| Accordion sottosezione | `max-height: 0→auto`, 200ms |
| Card hover | `background: --bg-surface → --bg-elevated`, 150ms |
| Badge gravità bloccante | Pulse: `scale(1→1.03)`, 600ms, infinite |
| PDF zoom | Smooth scale, 200ms, no snap |
| Toast/status | Fade-in 180ms, auto-dismiss 3s |

### 3.6 Accessibilità e dark mode
- `prefers-color-scheme: light` → override con palette chiara (`--bg-primary: #F5F7FA`, ecc.)
- Tutti i colori hanno contrast ratio ≥ 4.5:1
- Focus visible: outline 2px, offset 2px, colore accent
- `reduced-motion`: disabilita tutte le animazioni > 300ms

### 3.7 Iconografia

| Posizione | Icona | Fonte |
|---|---|---|
| ☰ Menu | Material Icons `menu` | inline SVG |
| 🔍 Cerca | Material Icons `search` | inline SVG |
| ⚙️ Impostazioni | Material Icons `settings` | inline SVG |
| 📷 Scanner | Material Icons `photo_camera` | inline SVG |
| 📄 PDF | Material Icons `picture_as_pdf` | inline SVG |
| ℹ️ Info | Material Icons `info` | inline SVG |

---

## 4. Implementazione — Checklist

- [ ] Aggiungere `<nav id="main-menu">` in `index.html`
- [ ] In `app.js`: funzione `renderMenu()` che genera il dropdown con accordion
- [ ] In `app.js`: handler tastiera (`keydown`) per combinazioni §2.1
- [ ] In `app.js`: gesture touch (pinch, swipe) per PDF e scanner
- [ ] In `style.css`: variabili CSS custom properties (§3.1), layout scaffold (§3.3)
- [ ] In `style.css`: animazioni keyframes (§3.5)
- [ ] Test: menu aperto/chiuso, navigazione tastiera, gesture PDF, scanner
- [ ] Sync: `tools/verify_sync.ps1` per parità sito ↔ asset Android

---

*Documento di specifica — da implementare nel prossimo ciclo di sviluppo.*
