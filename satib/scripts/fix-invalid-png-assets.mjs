import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const PNG_1X1_TRANSPARENT_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mNgAAIAAAUAAen63NgAAAAASUVORK5CYII=';

const targets = [
  'assets/images/not-found/Instagram.png',
  'assets/images/not-found/telegram.png',
].map((p) => resolve(process.cwd(), p));

const fallbackPngFromBase64 = Buffer.from(PNG_1X1_TRANSPARENT_BASE64, 'base64');
const fallbackSourceCandidates = [
  resolve(process.cwd(), 'assets/images/not-found/telegram.png'),
  resolve(process.cwd(), 'assets/images/not-found/Instagram.png'),
  resolve(process.cwd(), 'assets/images/not-found/illustration_404.png'),
];

const fallbackSourcePath = fallbackSourceCandidates.find(
  (candidatePath) => existsSync(candidatePath) && readFileSync(candidatePath).length > 100
);
const fallbackPng = fallbackSourcePath ? readFileSync(fallbackSourcePath) : fallbackPngFromBase64;

for (const filePath of targets) {
  if (!existsSync(filePath)) {
    writeFileSync(filePath, fallbackPng);
    console.log(`[postinstall] created missing png asset: ${filePath}`);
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
