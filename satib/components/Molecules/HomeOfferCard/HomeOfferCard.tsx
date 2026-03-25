import React, { memo } from 'react';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

import { HomeOfferCardFeatured } from './HomeOfferCardFeatured';
import { HomeOfferCardGrid } from './HomeOfferCardGrid';

export type HomeOfferCardProps = {
  item: HomeSectionItem;
  onPress: () => void;
  variant?: 'grid' | 'featured';
  /** Текст кнопки в промо-карточке (`featured`). По умолчанию — "Подать заявку". */
  ctaLabel?: string;
};

export const HomeOfferCard = memo(function HomeOfferCard({
  item,
  onPress,
  variant = 'grid',
  ctaLabel = 'Подать заявку',
}: HomeOfferCardProps) {
  const testID = `home-offer-card-${item.id}`;

  if (variant === 'featured') {
    return (
      <HomeOfferCardFeatured
        item={item}
        onPress={onPress}
        testID={testID}
        ctaLabel={ctaLabel}
      />
    );
  }

  return <HomeOfferCardGrid item={item} onPress={onPress} testID={testID} />;
});
