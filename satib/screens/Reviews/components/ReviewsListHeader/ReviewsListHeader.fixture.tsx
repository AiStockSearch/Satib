/* eslint-disable lingui/no-unlocalized-strings */
import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { createReviewsScreenStyles } from '../../Reviews.screen.styles';
import type { ReviewsDistributionItem, ReviewsMyTabId } from '../../Reviews.types';
import { ReviewsListHeader } from './ReviewsListHeader';

const distribution: ReviewsDistributionItem[] = [
  { stars: 5, percent: 60 },
  { stars: 4, percent: 25 },
  { stars: 3, percent: 10 },
  { stars: 2, percent: 3 },
  { stars: 1, percent: 2 },
];

function HeaderIncoming() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createReviewsScreenStyles(theme.colors), [theme.colors]);
  const [tab, setTab] = React.useState<ReviewsMyTabId>('incoming');
  return (
    <View style={{ paddingHorizontal: 12, paddingTop: 12 }}>
      <ReviewsListHeader
        styles={{
          headerSummary: styles.headerSummary,
          ctaGap: styles.ctaGap,
          sectionGap: styles.sectionGap,
        }}
        showMyTabs
        myActiveTab={tab}
        onChangeMyTab={setTab}
        incomingTabLabel='Входящие'
        outgoingTabLabel='Исходящие'
        showCreateReviewCta
        createReviewCtaLabel='Оставить отзыв'
        onPressCreateReview={() => undefined}
        averageRatingText='4.8'
        summarySubtitle='Отзывы о вас'
        summaryReviewsCountLabel='24 отзыва'
        summaryHint='Отвечайте покупателям'
        distribution={distribution}
      />
    </View>
  );
}

function HeaderTabsHidden() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createReviewsScreenStyles(theme.colors), [theme.colors]);
  return (
    <View style={{ paddingHorizontal: 12, paddingTop: 12 }}>
      <ReviewsListHeader
        styles={{
          headerSummary: styles.headerSummary,
          ctaGap: styles.ctaGap,
          sectionGap: styles.sectionGap,
        }}
        showMyTabs={false}
        myActiveTab='incoming'
        onChangeMyTab={() => undefined}
        incomingTabLabel='Входящие'
        outgoingTabLabel='Исходящие'
        averageRatingText='5.0'
        summarySubtitle='Все отзывы'
        summaryReviewsCountLabel='3 отзыва'
        summaryHint=''
        distribution={distribution}
      />
    </View>
  );
}

export default {
  WithTabs: () => <HeaderIncoming />,
  TabsHidden: () => <HeaderTabsHidden />,
};
