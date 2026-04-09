import React, { memo } from 'react';
import { View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';

import { ReviewsHubTabs } from '../ReviewsHubTabs';
import { ReviewsSummaryCard } from '../ReviewsSummaryCard';
import type { ReviewsListHeaderProps } from './ReviewsListHeader.types';

export const ReviewsListHeader = memo(function ReviewsListHeader({
  styles,
  showMyTabs,
  myActiveTab,
  onChangeMyTab,
  incomingTabLabel,
  outgoingTabLabel,
  showCreateReviewCta,
  createReviewCtaLabel,
  onPressCreateReview,
  averageRatingText,
  summarySubtitle,
  summaryReviewsCountLabel,
  summaryHint,
  distribution,
}: ReviewsListHeaderProps) {
  return (
    <View style={styles.headerSummary}>
      {showMyTabs ? (
        <ReviewsHubTabs
          active={myActiveTab}
          incomingLabel={incomingTabLabel}
          outgoingLabel={outgoingTabLabel}
          onChange={onChangeMyTab}
        />
      ) : null}
      {showCreateReviewCta && onPressCreateReview ? (
        <>
          <CtaButton
            label={createReviewCtaLabel ?? ''}
            onPress={onPressCreateReview}
            variant='successSolid'
            flex
            size='m'
            fullWidth
            testID='reviews-create-open'
          />
          <View style={styles.ctaGap} />
        </>
      ) : null}
      <ReviewsSummaryCard
        averageRatingText={averageRatingText}
        summarySubtitle={summarySubtitle}
        reviewsCountLabel={summaryReviewsCountLabel}
        summaryHint={summaryHint}
        distribution={distribution}
      />
      <View style={styles.sectionGap} />
    </View>
  );
});
