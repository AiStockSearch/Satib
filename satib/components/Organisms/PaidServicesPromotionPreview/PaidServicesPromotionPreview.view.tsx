import type { PaidServicesPromotionPreviewProps } from './PaidServicesPromotionPreview.types';
import { PaidServicesPromotionPreviewHost } from './components/PaidServicesPromotionPreviewHost';

export function PaidServicesPromotionPreviewView({
  previewMode,
  previewVm,
  listingCore,
  labels,
}: PaidServicesPromotionPreviewProps) {
  return (
    <PaidServicesPromotionPreviewHost
      mode={previewMode}
      vm={previewVm}
      listing={listingCore}
      urgentBadgeLabel={labels.urgentBadge}
    />
  );
}
