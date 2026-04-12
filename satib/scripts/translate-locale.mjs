/**
 * Fills a Lingui JSON catalog: empty translation ← MyMemory.
 * Usage: node ./scripts/translate-locale.mjs <path-to-locale.json> <langpair>
 * Example: node ./scripts/translate-locale.mjs ./locales/kk.json ru|kk
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const MAX_LEN = 450

async function translateText(text, langpair) {
  const q = text.slice(0, MAX_LEN)
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(langpair)}`
  let attempt = 0
  while (true) {
    const res = await fetch(url)
    if (res.status === 429) {
      attempt += 1
      if (attempt > 8) throw new Error('HTTP 429 (rate limit)')
      await sleep(2000 * attempt)
      continue
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const j = await res.json()
    if (j.responseStatus !== 200 || j.quotaFinished) {
      throw new Error(j.responseDetails || JSON.stringify(j))
    }
    return String(j.responseData?.translatedText ?? '').trim()
  }
}

async function main() {
  const rel = process.argv[2]
  const langpair = process.argv[3]
  if (!rel || !langpair) {
    console.error('Usage: node translate-locale.mjs <locale.json> <langpair>')
    process.exit(1)
  }
  const catPath = path.isAbsolute(rel) ? rel : path.join(__dirname, '..', rel)
  const catalog = JSON.parse(fs.readFileSync(catPath, 'utf8'))
  const entries = Object.entries(catalog)
  let translated = 0
  const delayMs = 500

  for (const [id, v] of entries) {
    const current = (v.translation ?? '').trim()
    if (current) continue

    const source = (v.message != null && String(v.message).length > 0 ? v.message : id).trim()
    if (!source) continue

    try {
      v.translation = await translateText(source, langpair)
      translated += 1
    } catch (e) {
      console.error('Stopped at id=', id, e?.message || e)
      break
    }
    if (translated % 25 === 0) console.log(`translated ${translated} …`)
    await sleep(delayMs)
  }

  fs.writeFileSync(catPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8')
  console.log('wrote', catPath, 'new:', translated)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
