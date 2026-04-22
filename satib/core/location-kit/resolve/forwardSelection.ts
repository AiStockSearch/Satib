import type { OsmForwardGeocodeHit } from './osmForward';

function normalize(value: string | undefined): string {
  return String(value ?? '').trim().toLowerCase();
}

function extractHouseToken(query: string): string | null {
  const normalized = query.trim().replace(/\s+/g, ' ');
  if (!normalized) return null;
  const housePatterns = [
    /\b(?:д\.?|дом)\s*([0-9a-zа-я\-\/]+)\b/i,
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

  if (requiredHouse && house !== requiredHouse) {
    return -1;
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
