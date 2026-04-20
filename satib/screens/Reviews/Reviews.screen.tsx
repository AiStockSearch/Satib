import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { View } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { colors as colorsConstants } from '@/constants/Colors';
import { ReviewsHubScrollBody } from './components/ReviewsHubScrollBody';
import { pickReviewsScreenModalsProps, ReviewsScreenModals } from './components/ReviewsScreenModals';
import { createReviewsScreenStyles } from './Reviews.screen.styles';
import type { ReviewsViewProps } from './Reviews.types';

export const ReviewsView = memo(function ReviewsView(props: ReviewsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createReviewsScreenStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.screen}>
      <AppHeader
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text} 
        title={props.title}
        canGoBack
        onPressBack={props.onPressBack}
      />

      <View style={styles.chrome}>
        <ReviewsHubScrollBody
          styles={styles}
          profileRatingStarFilled={theme.colors.profileRatingStarFilled}
          reviews={props.reviews}
          overlayMode={props.overlayMode}
          overlayCopy={props.overlayCopy}
          onOverlayRetry={props.onOverlayRetry}
          listRefreshing={props.listRefreshing}
          onRefresh={props.onRefresh}
          onEndReached={props.onEndReached}
          listLoadingMore={props.listLoadingMore}
          productLinePrefix={props.productLinePrefix}
          replyCtaLabel={props.replyCtaLabel}
          onPressReviewMore={props.onPressReviewMore}
          onPressReviewReply={props.onPressReviewReply}
          canReplyToReviews={props.canReplyToReviews}
          showMyTabs={props.showMyTabs}
          myActiveTab={props.myActiveTab}
          onChangeMyTab={props.onChangeMyTab}
          incomingTabLabel={props.incomingTabLabel}
          outgoingTabLabel={props.outgoingTabLabel}
          showCreateReviewCta={props.showCreateReviewCta}
          createReviewCtaLabel={props.createReviewCtaLabel}
          onPressCreateReview={props.onPressCreateReview}
          averageRatingText={props.averageRatingText}
          summarySubtitle={props.summarySubtitle}
          summaryReviewsCountLabel={props.summaryReviewsCountLabel}
          summaryHint={props.summaryHint}
          distribution={props.distribution}
        />
      </View>

      <ReviewsScreenModals {...pickReviewsScreenModalsProps(props)} />
    </View>
  );
});
