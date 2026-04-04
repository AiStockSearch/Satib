export type DescriptionSegment =
  | { type: 'text'; text: string }
  | { type: 'image'; uri: string };

const IMG_TAG_RE = /<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
const MD_IMG_RE = /!\[[^\]]*]\(\s*([^)\s]+)\s*\)/g;

function isAllowedImageUri(raw: string): boolean {
  const u = raw.trim();
  if (!u) return false;
  if (/^javascript:/i.test(u)) return false;
  return /^https?:\/\//i.test(u) || u.startsWith('//');
}

function normalizeUri(raw: string): string {
  const t = raw.trim();
  if (t.startsWith('//')) return `https:${t}`;
  return t;
}

type RawMatch = { start: number; end: number; uri: string };

function collectMatches(source: string): RawMatch[] {
  const out: RawMatch[] = [];
  let m: RegExpExecArray | null;
  const imgRe = new RegExp(IMG_TAG_RE.source, IMG_TAG_RE.flags);
  while ((m = imgRe.exec(source)) !== null) {
    const uri = (m[1] ?? '').trim();
    if (isAllowedImageUri(uri)) {
      out.push({ start: m.index, end: m.index + m[0].length, uri: normalizeUri(uri) });
    }
  }
  const mdRe = new RegExp(MD_IMG_RE.source, MD_IMG_RE.flags);
  while ((m = mdRe.exec(source)) !== null) {
    const uri = (m[1] ?? '').trim();
    if (isAllowedImageUri(uri)) {
      out.push({ start: m.index, end: m.index + m[0].length, uri: normalizeUri(uri) });
    }
  }
  out.sort((a, b) => a.start - b.start);
  const filtered: RawMatch[] = [];
  let lastEnd = -1;
  for (const x of out) {
    if (x.start < lastEnd) continue;
    filtered.push(x);
    lastEnd = x.end;
  }
  return filtered;
}

/**
 * Разбивает описание на текст и встроенные картинки (HTML `<img src="…">`, Markdown `![](url)`).
 */
export function parseDescriptionSegments(raw: string): DescriptionSegment[] {
  const source = raw;
  const trimmed = source.trim();
  if (!trimmed) return [];

  const matches = collectMatches(source);
  if (matches.length === 0) {
    return [{ type: 'text', text: source }];
  }

  const segments: DescriptionSegment[] = [];
  let cursor = 0;
  for (const x of matches) {
    if (x.start > cursor) {
      const text = source.slice(cursor, x.start);
      if (text.length > 0) segments.push({ type: 'text', text });
    }
    segments.push({ type: 'image', uri: x.uri });
    cursor = x.end;
  }
  if (cursor < source.length) {
    const text = source.slice(cursor);
    if (text.length > 0) segments.push({ type: 'text', text });
  }
  return segments.length > 0 ? segments : [{ type: 'text', text: source }];
}

const DESCRIPTION_COLLAPSE_MIN_CHARS = 280;

/**
 * Сохраняет порядок блоков; обрезает только текстовые части по лимиту символов.
 */
export function truncateDescriptionSegments(
  segments: DescriptionSegment[],
  expanded: boolean
): DescriptionSegment[] {
  if (expanded) return segments;
  let used = 0;
  const out: DescriptionSegment[] = [];
  for (const seg of segments) {
    if (seg.type === 'image') {
      out.push(seg);
      continue;
    }
    const remaining = DESCRIPTION_COLLAPSE_MIN_CHARS - used;
    if (remaining <= 0) break;
    if (seg.text.length <= remaining) {
      out.push(seg);
      used += seg.text.length;
    } else {
      out.push({ type: 'text', text: `${seg.text.slice(0, remaining)}…` });
      break;
    }
  }
  return out.length > 0 ? out : segments;
}
