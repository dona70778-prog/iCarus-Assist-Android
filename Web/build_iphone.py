"""Build the iPhone edition without changing the Android assets."""
from hashlib import sha256
from pathlib import Path
from PIL import Image, ImageOps
import json
import re
import shutil
import subprocess

root = Path(__file__).resolve().parents[1]
src = root / 'assets/carm-assist'
out = root / 'docs/iphone'
out.mkdir(parents=True, exist_ok=True)
fixed = ['css/style.css', 'assets/logo.png', 'assets/icarus-brand.png'] + [
    'js/' + name + '.js' for name in ('extra-data', 'data', 'analyzer', 'catalogue-language', 'language', 'app')
]
logos = [
    p.removeprefix('assets/carm-assist/') for p in subprocess.check_output(
        ['git', 'ls-files', 'assets/carm-assist/assets/brand-logos'], cwd=root, text=True
    ).splitlines() if re.fullmatch(r'assets/carm-assist/assets/brand-logos/[a-z0-9-]+\.(svg|png|jpg)', p)
]
for name in fixed + logos:
    f = out / name
    f.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src / name, f)
copy = out / 'js/app.js'
app = copy.read_text(encoding='utf-8')
def replace_once(text, old, new):
    assert text.count(old) == 1, old
    return text.replace(old, new)
# PDF.js and the Android bridge are not included. Open the original public URL in Safari.
base = app.index('  function openPdfViewer(')
boundary = app.index('\n  }', base) + len('\n  }')
app = app[:base] + '''  function openPdfViewer(url) {
    try {
      const pdf = new URL(url);
      if ((pdf.protocol === "https:" || pdf.protocol === "http:") && !pdf.username && !pdf.password) {
        window.open(pdf.href, "_blank", "noopener,noreferrer");
      }
    } catch (_) {}
  }''' + app[boundary:]
base=app.index('  var PROXY_PDF_OK')
boundary=app.index('  function openPdfViewer(',base)
app = app[:base] + app[boundary:]
# Keep analysis of pasted text offline. Do not load remote OCR scripts or request cameras.
a = app.index('  var tesseractReady')
b = app.index('  function renderScanner', a)
app = app[:a] + '  var tesseractReady = false;\n  function ensureTesseract(cb) { cb(); }\n\n' + app[b:]
app = replace_once(app, 'statusBox.textContent = "L\'OCR richiede una connessione internet (Tesseract.js). Puoi comunque incollare il testo della targhetta qui sotto.";', '''statusBox.textContent = "Su iPhone puoi copiare il testo della targhetta con Foto e incollarlo qui sotto.";
      document.querySelectorAll(".scan-guide, .scan-controls, .video-wrap").forEach(function (item) { item.hidden = true; });''')
app = replace_once(app, 'taskCard("scanner", "Scansiona targhetta", "Identifica il modello da una foto.", "#/scanner")',
                    'taskCard("scanner", "Testo targhetta", "Incolla il testo e analizza il modello.", "#/scanner")')
copy.write_text(app,encoding='utf-8')
index = (src / 'index.html').read_text(encoding='utf-8')
index = replace_once(index, 'width=device-width, initial-scale=1.0', 'width=device-width, initial-scale=1.0, viewport-fit=cover')
index = replace_once(index, '</head>', '''  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; connect-src 'self'; base-uri 'self'; form-action 'self'">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="apple-touch-icon" href="./touch.png">
  <link rel="stylesheet" href="./web.css">
  <script src="./web.js" defer></script>
</head>''')
index = replace_once(index, '<div id="app"></div>', '''<details id="iphone-help"><summary>iPhone · installazione e offline</summary>
    <p id="iphone-install">In Safari: Condividi → Aggiungi alla schermata Home → Aggiungi.</p>
    <p id="iphone-offline" role="status">Connessione necessaria al primo avvio.</p>
  </details>
  <div id="app"></div>''')
(out/'index.html').write_text(index,encoding='utf-8')
for name in ('web.js','web.css'):
    shutil.copyfile(Path(__file__).parent / name, out / name)
im = Image.open(src/'assets/logo.png').convert('RGBA')
for name, dim in (('touch.png',180),('icon-192.png',192),('icon-512.png',512)):
    background=Image.new('RGBA',(dim,dim),'#123b3b')
    fg=ImageOps.contain(im,(round(dim*.82),round(dim*.82)),Image.Resampling.LANCZOS)
    background.alpha_composite(fg,((dim-fg.width)//2,(dim-fg.height)//2))
    background.convert('RGB').save(out/name,optimize=True)
manifest={'id':'./','name':'iCarus Assist','short_name':'iCarus Assist','lang':'it','start_url':'./','scope':'./','display':'standalone','background_color':'#f5f6f4','theme_color':'#123b3b','icons':[{'src':f'./icon-{size}.png','sizes':f'{size}x{size}','type':'image/png','purpose':'any'} for size in (192,512)]}
(out/'manifest.webmanifest').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
items=sorted(fixed + logos + ['index.html','manifest.webmanifest','web.js','web.css','touch.png','icon-192.png','icon-512.png'])
h=sha256()
for name in items:
    h.update(name.encode())
    h.update((out/name).read_bytes())
files=['./']+['./'+name for name in items]
sw="""'use strict';
const prefix='icarus-assist-iphone-';
const cacheName=prefix+'__VERSION__';
const files=__FILES__;
const allowed=new Set(files.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 try{await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));}
 catch(error){await caches.delete(cacheName);throw error;}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!allowed.has(event.request.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  return await cache.match(event.request)||fetch(event.request);
 })());
});
"""
(out/'sw.js').write_text(sw.replace('__VERSION__',h.hexdigest()[:14]).replace('__FILES__',json.dumps(files)),encoding='utf-8')
print(f'{len(files)} offline URLs; {sum((out/item).stat().st_size for item in items)} bytes')
