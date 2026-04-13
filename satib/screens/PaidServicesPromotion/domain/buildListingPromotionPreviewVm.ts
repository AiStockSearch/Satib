import type {
  BuildListingPromotionPreviewVmInput,
  ListingPromotionPreviewVm,
} from './paidServicesPromotionPreview.types';

export function buildListingPromotionPreviewVm(
  input: BuildListingPromotionPreviewVmInput,
): ListingPromotionPreviewVm {
  const { urgent, priceHighlight, colorHighlight } = input.services;
  return {
    showUrgentBadge: urgent,
    pricePresentation: priceHighlight ? 'pill' : 'plain',
    cardFrame: colorHighlight ? 'emphasized' : 'default',
  };
}
