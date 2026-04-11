import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const PNG_1X1_TRANSPARENT_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO2Z9XcAAAAASUVORK5CYII=';

const targets = [
  'assets/images/not-found/instagram.png',
  'assets/images/not-found/telegram.png',
  'assets/images/not-found/menu.png',
  'assets/images/not-found/ellipse2579.png',
  'assets/images/not-found/ellipse33.png',
  'assets/images/not-found/union.png',
  'assets/images/not-found/telegram_overlay.png',
  'assets/images/not-found/search.png',
].map((p) => resolve(process.cwd(), p));

const fallbackPng = Buffer.from(PNG_1X1_TRANSPARENT_BASE64, 'base64');

for (const filePath of targets) {
  if (!existsSync(filePath)) {
    console.log(`[postinstall] skip missing asset: ${filePath}`);
    continue;
  }

  const source = readFileSync(filePath);
  const asText = source.toString('utf8').trimStart();
  const shouldReplace = asText.startsWith('<svg') || source.length < 100;

  if (!shouldReplace) {
    console.log(`[postinstall] png asset already valid: ${filePath}`);
    continue;
  }

  writeFileSync(filePath, fallbackPng);
  console.log(`[postinstall] replaced invalid png payload: ${filePath}`);
}
