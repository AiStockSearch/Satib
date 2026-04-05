/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ReviewsSummaryCard } from './ReviewsSummaryCard';

const DISTRIBUTION = [
  { stars: 5 as const, percent: 40 },
  { stars: 4 as const, percent: 30 },
  { stars: 3 as const, percent: 15 },
  { stars: 2 as const, percent: 10 },
  { stars: 1 as const, percent: 5 },
];

export default {
  Default: () => (
    <ReviewsSummaryCard
      averageRatingText='4,6'
      summarySubtitle='Рейтинг продавца'
      reviewsCountLabel='128 отзывов'
      summaryHint='Отзывы от покупателей за последние 12 месяцев'
      distribution={DISTRIBUTION}
    />
  ),
};
