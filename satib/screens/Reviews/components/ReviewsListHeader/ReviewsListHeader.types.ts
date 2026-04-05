import type { ReviewsDistributionItem, ReviewsMyTabId } from '../../Reviews.types';
import type { ReviewsScreenStyles } from '../../Reviews.screen.styles';

export type ReviewsListHeaderProps = {
  styles: Pick<ReviewsScreenStyles, 'headerSummary' | 'ctaGap' | 'sectionGap'>;
  showMyTabs: boolean;
  myActiveTab: ReviewsMyTabId;
  onChangeMyTab: (tab: ReviewsMyTabId) => void;
  incomingTabLabel: string;
  outgoingTabLabel: string;
  showCreateReviewCta?: boolean;
  createReviewCtaLabel?: string;
  onPressCreateReview?: () => void;
  averageRatingText: string;
  summarySubtitle: string;
  summaryReviewsCountLabel: string;
  summaryHint: string;
  distribution: ReviewsDistributionItem[];
};
