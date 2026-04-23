import type { OsmForwardGeocodeHit } from './osmForward';

function normalize(value: string | undefined): string {
  return String(value ?? '').trim().toLowerCase();
}

/** Сравнение домов RU: «3с1», «3 с1», «3  с  1» после нормализации совпадают. */
export function houseComparableKey(value: string | undefined): string {
  return normalize(value).replace(/\s+/g, '').replace(/ё/g, 'е');
}

function extractHouseToken(query: string): string | null {
  const normalized = query.trim().replace(/\s+/g, ' ');
  if (!normalized) return null;
  const housePatterns = [
    /\b(?:д\.?|дом)\s*([0-9a-zа-я\-\/]+)\b/i,
    // Строение/корпус без пробела («3с1») или с пробелами («3 с 1») — до общего шаблона,
    // иначе `\d+[a-zа-я]?` съедает только «3с» и ломает матч с OSM `house_number` «3 с1».
    /\b(\d+\s*[сС]\s*\d+[a-zа-я]?)\b/i,
    /\b([0-9]+[a-zа-я]?(?:[-\/][0-9a-zа-я]+)?)\b/i,
  ];
  for (const pattern of housePatterns) {
    const match = normalized.match(pattern);
    if (match?.[1]) return normalize(match[1]);
  }
  return null;
}

function scoreHit(hit: OsmForwardGeocodeHit, requiredHouse: string | null): number {
  const country = normalize(hit.countryCode);
  const district = normalize(hit.districtName);
  const city = normalize(hit.cityName);
  const street = normalize(hit.street);
  const house = normalize(hit.houseNumber);
  const postal = normalize(hit.postalCode);

  if (requiredHouse && hit.houseNumber) {
    if (houseComparableKey(hit.houseNumber) !== houseComparableKey(requiredHouse)) {
      return -1;
    }
  }

  let score = 0;
  if (country) score += 2;
  if (district) score += 2;
  if (city) score += 1;
  if (street) score += 1;
  if (house) score += 2;
  if (postal) score += 1;
  return score;
}

export function selectBestForwardHit(query: string, candidates: OsmForwardGeocodeHit[]): OsmForwardGeocodeHit | null {
  if (candidates.length === 0) return null;
  const requiredHouse = extractHouseToken(query);
  let best: { hit: OsmForwardGeocodeHit; score: number } | null = null;

  for (const candidate of candidates) {
    const score = scoreHit(candidate, requiredHouse);
    if (score < 0) continue;
    if (!best || score > best.score) {
      best = { hit: candidate, score };
    }
  }

  if (!best) {
    return null;
  }
  return best.hit;
}
