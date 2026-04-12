/**
 * Post-process Lingui JSON catalogs: decode HTML entities and strip bogus <g>…</g>
 * from machine-translated strings (MyMemory returns XML-ish fragments).
 *
 * Run: node ./scripts/fix-locale-translation-entities.mjs ./locales/uz.json ./locales/kk.json …
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function fixTranslation(s) {
  if (typeof s !== 'string' || !s) return s;
  let out = s;
  out = out.replace(/<g id="\d+">(.*?)<\/g>/gis, '$1');
  out = out.replace(/&#39;|&#x27;|&apos;/gi, "'");
  out = out.replace(/&quot;|&#34;/gi, '"');
  out = out.replace(/&#10;|&NewLine;/gi, '\n');
  out = out.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
  out = out.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  return out;
}

function processFile(absPath) {
  const raw = fs.readFileSync(absPath, 'utf8');
  const catalog = JSON.parse(raw);
  let n = 0;
  for (const entry of Object.values(catalog)) {
    if (entry && typeof entry.translation === 'string') {
      const next = fixTranslation(entry.translation);
      if (next !== entry.translation) {
        entry.translation = next;
        n += 1;
      }
    }
  }
  fs.writeFileSync(absPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  console.log(path.basename(absPath), 'updated entries:', n);
}

const args = process.argv.slice(2);
const files =
  args.length > 0
    ? args
    : ['uz.json', 'kk.json', 'tg.json', 'en.json'].map((f) => path.join(__dirname, '..', 'locales', f));

for (const f of files) {
  const abs = path.isAbsolute(f) ? f : path.join(process.cwd(), f);
  if (!fs.existsSync(abs)) {
    console.warn('skip missing', abs);
    continue;
  }
  processFile(abs);
}
