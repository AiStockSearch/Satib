import { adsApi } from '@/api/ads';
import type { CreateAdDto, ResolveLocationResponseDto, UpdateAdDto } from '@/api/ads';

export type ListingAdPersistPorts = {
  resolveLocation: (input: { latitude: number; longitude: number }) => Promise<ResolveLocationResponseDto>;
  createAd: (payload: CreateAdDto) => Promise<unknown>;
  updateAd: (adId: string, payload: UpdateAdDto) => Promise<unknown>;
};

export const defaultListingAdPersistPorts: ListingAdPersistPorts = {
  resolveLocation: (input) => adsApi.resolveLocation(input),
  createAd: (payload) => adsApi.createAd(payload),
  updateAd: (adId, payload) => adsApi.updateAd(adId, payload),
};
