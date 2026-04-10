export type MapGeocodeCandidate = {
  id: string;
  title: string;
  subtitle?: string;
  latitude: number;
  longitude: number;
  precision?: 'country' | 'region' | 'city' | 'street' | 'house' | 'unknown';
};

export type MapReverseGeocodeResult = {
  addressLabel: string;
  city?: string;
  district?: string;
  countryCode?: string;
};
