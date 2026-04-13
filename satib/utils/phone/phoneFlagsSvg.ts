import type { PhoneCountry } from './phoneCountries';

const UZ_FLAG_SVG = `
<svg width="30" height="20" viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg">
  <rect width="30" height="20" rx="3" fill="#FFFFFF"/>
  <rect width="30" height="6.4" y="0" fill="#00A3E0"/>
  <rect width="30" height="6.4" y="13.6" fill="#1EB53A"/>
  <rect width="30" height="0.8" y="6.4" fill="#D22F27"/>
  <rect width="30" height="0.8" y="12.8" fill="#D22F27"/>
  <path d="M6.8 3.4a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 0 1 0-3.8z" fill="#FFFFFF"/>
  <circle cx="8.1" cy="5.3" r="1.2" fill="#00A3E0"/>
</svg>
`.trim();

const RU_FLAG_SVG = `
<svg width="30" height="20" viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg">
  <rect width="30" height="20" rx="3" fill="#FFFFFF"/>
  <rect width="30" height="6.67" y="6.67" fill="#0039A6"/>
  <rect width="30" height="6.66" y="13.34" fill="#D52B1E"/>
</svg>
`.trim();

const KZ_FLAG_SVG = `
<svg width="30" height="20" viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg">
  <rect width="30" height="20" rx="3" fill="#00AFCA"/>
  <circle cx="15" cy="10" r="3" fill="#FEC50C"/>
  <rect x="2" y="3" width="1.2" height="14" fill="#FEC50C"/>
</svg>
`.trim();

const TJ_FLAG_SVG = `
<svg width="30" height="20" viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg">
  <rect width="30" height="20" rx="3" fill="#FFFFFF"/>
  <rect width="30" height="6.67" y="0" fill="#CE1126"/>
  <rect width="30" height="6.66" y="13.34" fill="#239F40"/>
  <path d="M15 9.2l0.95 1.9h2.1l-1.7 1.23l0.65 2.07L15 13.2l-2 1.2l0.65-2.07l-1.7-1.23h2.1z" fill="#F8C300"/>
</svg>
`.trim();

const PHONE_FLAG_SVG_BY_ID: Record<PhoneCountry['id'], string> = {
  uz: UZ_FLAG_SVG,
  ru: RU_FLAG_SVG,
  kz: KZ_FLAG_SVG,
  tj: TJ_FLAG_SVG,
};

export function getPhoneFlagSvg(countryId: PhoneCountry['id']): string {
  return PHONE_FLAG_SVG_BY_ID[countryId];
}
