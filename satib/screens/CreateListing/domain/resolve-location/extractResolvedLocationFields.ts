import type { ResolveLocationResponseDto } from '@/api/ads';

type LooseResolvedLocation = ResolveLocationResponseDto & {
  address?: {
    country_code?: string | null;
    city?: string | null;
    town?: string | null;
    village?: string | null;
    municipality?: string | null;
    county?: string | null;
    state?: string | null;
    region?: string | null;
    ['ISO3166-2-lvl4']?: string | null;
  } | null;
  city_name?: string | null;
  city?: string | null;
  state?: string | null;
  region?: string | null;
};

export type ExtractedResolvedLocationFields = {
  countryCodeRaw: string;
  regionCodeRaw: string;
  regionNameRuRaw: string;
  cityNameRaw: string;
};

export function extractResolvedLocationFields(
  resolvedLocation: ResolveLocationResponseDto | null
): ExtractedResolvedLocationFields {
  const x = (resolvedLocation ?? null) as LooseResolvedLocation | null;
  const countryCodeRaw = String(x?.country_code ?? x?.address?.country_code ?? '')
    .trim()
    .toUpperCase();
  const regionCodeRaw = String(x?.region_code ?? x?.address?.['ISO3166-2-lvl4'] ?? '')
    .trim();
  const regionNameRuRaw = String(
    x?.region_name_ru ?? x?.address?.state ?? x?.state ?? x?.address?.region ?? x?.region ?? ''
  ).trim();
  const cityNameRaw = String(
    x?.city_name ??
      x?.city ??
      x?.address?.city ??
      x?.address?.town ??
      x?.address?.village ??
      x?.address?.municipality ??
      x?.address?.county ??
      x?.address?.state ??
      ''
  ).trim();

  return {
    countryCodeRaw,
    regionCodeRaw,
    regionNameRuRaw,
    cityNameRaw,
  };
}
