// Carm Assist — trigger automatici (equivalente OpenCode dei hook .claude/.codex).
// Dopo una modifica a un file del sito o dell'app lancia tools/auto-audit.js in background
// e annota l'esito in engine/tools/audit-logs/. Non blocca mai la sessione e non modifica file.
import { spawn } from "node:child_process"
import { appendFileSync, closeSync, mkdirSync, openSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

// .../engine/.opencode/plugins/carm-auto-agents/index.ts -> engine/ -> radice portale
const HERE = dirname(fileURLToPath(import.meta.url))
const ENGINE = join(HERE, "..", "..", "..")
const ROOT = join(ENGINE, "..")
const AUDIT = join(ROOT, "tools", "auto-audit.js")
const LOGDIR = join(ENGINE, "tools", "audit-logs")
const MIN_INTERVAL_MS = 45_000
const TOOL_MODIFICA = /edit|write|patch|apply/

const ultimaEsecuzione = new Map()

function normalizza(valore) {
  return String(valore ?? "").replace(/\\/g, "/")
}

function scegliAgente(file) {
  const f = normalizza(file)
  if (!f) return null
  if (!f.includes("carm-assist/") && !f.includes("carm_assist_android/")) return null
  if (/(^|\/)(scan_camera\.dart|analyzer\.js|main\.dart)$/.test(f)) return "carm-scanner"
  if (/(^|\/)(pdf_viewer\.dart|pdf_document\.dart|pdf_cache\.dart|viewer\.js)$/.test(f)) return "carm-pdf"
  return "quick"
}

function percorsi(input) {
  if (!input || typeof input !== "object") return []
  const out = []
  for (const chiave of ["filePath", "path", "file", "filename", "target"]) {
    if (typeof input[chiave] === "string") out.push(input[chiave])
  }
  if (Array.isArray(input.files)) {
    for (const voce of input.files) {
      if (typeof voce === "string") out.push(voce)
      else if (voce && typeof voce === "object" && typeof voce.path === "string") out.push(voce.path)
    }
  }
  return out
}

function avvia(agente) {
  const adesso = Date.now()
  if (adesso - (ultimaEsecuzione.get(agente) ?? 0) < MIN_INTERVAL_MS) return
  ultimaEsecuzione.set(agente, adesso)

  try {
    mkdirSync(LOGDIR, { recursive: true })
    const log = join(LOGDIR, `auto-${agente}.log`)
    const fd = openSync(log, "a")
    appendFileSync(log, `\n=== ${new Date().toISOString()} ${agente} ===\n`)
    const child = spawn("node", [AUDIT, "--quiet", "--agent", agente], {
      cwd: ROOT,
      detached: true,
      windowsHide: true,
      stdio: ["ignore", fd, fd],
    })
    child.on("exit", (code) => {
      try {
        appendFileSync(log, `--- exit ${code} ---\n`)
        closeSync(fd)
      } catch {
        // log gia chiuso: niente da fare
      }
    })
    child.unref()
  } catch (errore) {
    console.error("[carm-auto-agents]", errore?.message ?? errore)
  }
}

export default {
  id: "carm-auto-agents",
  async setup(ctx) {
    if (typeof ctx?.tool?.hook !== "function") return
    await ctx.tool.hook("execute.after", (event) => {
      try {
        if (!event) return
        if (event.status === "error") return
        if (!TOOL_MODIFICA.test(String(event.tool ?? "").toLowerCase())) return
        const agenti = new Set()
        for (const file of percorsi(event.input)) {
          const agente = scegliAgente(file)
          if (agente) agenti.add(agente)
        }
        for (const agente of agenti) avvia(agente)
      } catch (errore) {
        console.error("[carm-auto-agents]", errore?.message ?? errore)
      }
    })
  },
}
