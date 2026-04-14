import type {
  ListingPromotionPreviewListing,
  ListingPromotionPreviewVm,
  PromotionPreviewMode,
} from './model/preview.model';

export type PaidServicesPromotionPreviewLabels = {
  urgentBadge: string;
};

export type PaidServicesPromotionPreviewProps = {
  previewMode: PromotionPreviewMode;
  previewVm: ListingPromotionPreviewVm;
  listingCore: ListingPromotionPreviewListing;
  labels: PaidServicesPromotionPreviewLabels;
};
