import React, { memo } from 'react';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { View } from 'react-native';
import { s } from '@/utils/scale';
import { HomeOfferCardFeatured } from './HomeOfferCardFeatured';
import { HomeOfferCardGrid } from './HomeOfferCardGrid';

type HomeOfferCardGridVariantProps = {
  variant?: 'grid';
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  favoriteAddA11yLabel?: string;
  favoriteRemoveA11yLabel?: string;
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
  /** Подпись карточки для a11y (вариант grid); опционально — иначе строится из заголовка и цены. */
  gridCardAccessibilityLabel?: string;
} & (HomeOfferCardGridVariantProps | HomeOfferCardFeaturedVariantProps);

export const HomeOfferCard = memo(function HomeOfferCard({
  item,
  onPress,
  gridCardAccessibilityLabel,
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

  const {
    isFavorite,
    onPressFavorite,
    favoriteAddA11yLabel,
    favoriteRemoveA11yLabel,
  } = rest as HomeOfferCardGridVariantProps;

  return (

    <HomeOfferCardGrid
      item={item}
      onPress={onPress}
      testID={testID}
      cardAccessibilityLabel={gridCardAccessibilityLabel}
      isFavorite={isFavorite}
      onPressFavorite={onPressFavorite}
      favoriteAddA11yLabel={favoriteAddA11yLabel}
      favoriteRemoveA11yLabel={favoriteRemoveA11yLabel}
      />
  );
});
