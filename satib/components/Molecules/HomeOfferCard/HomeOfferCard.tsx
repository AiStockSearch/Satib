import React, { memo } from 'react';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

import { HomeOfferCardFeatured } from './HomeOfferCardFeatured';
import { HomeOfferCardGrid } from './HomeOfferCardGrid';

type HomeOfferCardGridVariantProps = {
  variant?: 'grid';
};

type HomeOfferCardFeaturedVariantProps = {
  variant: 'featured';
  /** Текст бейджа/чипа (например, "Для бизнеса"). */
  chipLabel: string;
  /** Текст кнопки CTA. */
  ctaLabel: string;
};

export type HomeOfferCardProps = {
  item: HomeSectionItem;
  onPress: () => void;
} & (HomeOfferCardGridVariantProps | HomeOfferCardFeaturedVariantProps);

export const HomeOfferCard = memo(function HomeOfferCard({
  item,
  onPress,
  variant = 'grid',
  ...rest
}: HomeOfferCardProps) {
  const testID = `home-offer-card-${item.id}`;

  if (variant === 'featured') {
    const { ctaLabel, chipLabel } = rest as HomeOfferCardFeaturedVariantProps;
    return (
      <HomeOfferCardFeatured
        item={item}
        onPress={onPress}
        testID={testID}
        ctaLabel={ctaLabel}
        chipLabel={chipLabel}
      />
    );
  }

  return <HomeOfferCardGrid item={item} onPress={onPress} testID={testID} />;
});
