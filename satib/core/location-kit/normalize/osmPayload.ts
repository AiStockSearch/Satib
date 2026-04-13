export type OsmNominatimAddressBlock = {
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  county?: string;
  state?: string;
  region?: string;
};

export function parseOsmAddressParts(payload: { address?: OsmNominatimAddressBlock }): {
  cityName: string;
  regionName: string;
} {
  const cityName = String(
    payload.address?.city ??
      payload.address?.town ??
      payload.address?.village ??
      payload.address?.municipality ??
      payload.address?.county ??
      ''
  ).trim();
  const regionName = String(payload.address?.state ?? payload.address?.region ?? '').trim();
  return { cityName, regionName };
}
