import { memo, useMemo, type ReactNode } from 'react';
import { View } from 'react-native';

import type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';
import type { PaidServicesPromotionPreviewMockListing } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import type { ListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types';

import { PaidServicesPromotionPreviewDesktop } from '../PaidServicesPromotionPreviewDesktop';
import { PaidServicesPromotionPreviewMobile } from '../PaidServicesPromotionPreviewMobile';
import { PaidServicesPromotionPreviewReels } from '../PaidServicesPromotionPreviewReels';
import { createPaidServicesPromotionPreviewHostStyles } from './PaidServicesPromotionPreviewHost.styles';

export type PaidServicesPromotionPreviewHostProps = {
  mode: PromotionPreviewChannel;
  vm: ListingPromotionPreviewVm;
  listing: PaidServicesPromotionPreviewMockListing;
  urgentBadgeLabel: string;
};

export const PaidServicesPromotionPreviewHost = memo(function PaidServicesPromotionPreviewHost({
  mode,
  vm,
  listing,
  urgentBadgeLabel,
}: PaidServicesPromotionPreviewHostProps) {
  const styles = useMemo(() => createPaidServicesPromotionPreviewHostStyles(), []);

  const listingCore = useMemo(
    () => ({
      image: listing.image,
      title: listing.title,
      priceLabel: listing.priceLabel,
    }),
    [listing.image, listing.title, listing.priceLabel],
  );

  let content: ReactNode;
  switch (mode) {
    case 'desktop':
      content = (
        <PaidServicesPromotionPreviewDesktop
          vm={vm}
          listing={listingCore}
          urgentBadgeLabel={urgentBadgeLabel}
        />
      );
      break;
    case 'mobile':
      content = (
        <PaidServicesPromotionPreviewMobile
          vm={vm}
          listing={listingCore}
          urgentBadgeLabel={urgentBadgeLabel}
        />
      );
      break;
    case 'reels':
      content = (
        <PaidServicesPromotionPreviewReels vm={vm} listing={listing} urgentBadgeLabel={urgentBadgeLabel} />
      );
      break;
    default: {
      const _ex: never = mode;
      throw new Error(`unexpected preview mode: ${String(_ex)}`);
    }
  }

  return (
    <View style={styles.root} testID='paid-services-promotion-preview-host'>
      {content}
    </View>
  );
});
