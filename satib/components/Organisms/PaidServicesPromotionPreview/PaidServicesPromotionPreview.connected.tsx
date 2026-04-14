import { memo } from 'react';

import type { PaidServicesPromotionPreviewProps } from './PaidServicesPromotionPreview.types';
import { PaidServicesPromotionPreviewView } from './PaidServicesPromotionPreview.view';

export const PaidServicesPromotionPreview = memo(function PaidServicesPromotionPreview(
  props: PaidServicesPromotionPreviewProps,
) {
  const { previewMode } = props;

  switch (previewMode) {
    case 'desktop':
    case 'mobile':
    case 'reels':
      return <PaidServicesPromotionPreviewView {...props} />;
    default: {
      const exhaustiveCheck: never = previewMode;
      throw new Error(`Unexpected preview mode: ${String(exhaustiveCheck)}`);
    }
  }
});
