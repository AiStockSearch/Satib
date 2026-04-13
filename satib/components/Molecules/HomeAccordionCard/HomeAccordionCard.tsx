import React, { memo, useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import {
  createHomeAccordionCardThemedStyles,
  homeAccordionCardStaticStyles,
} from './HomeAccordionCard.styles';

export type HomeAccordionCardItem = {
  id: string;
  /** См. `HomeSectionItem.listRowKey` — уникальный ключ при дублях `id` в карусели. */
  listRowKey?: string;
  title: string;
  subtitle: string;
  image?: ImageSourcePropType;
};

export type HomeAccordionCardProps = {
  item: HomeAccordionCardItem;
  onPressItem: (item: HomeAccordionCardItem) => void;
};

export const HomeAccordionCard = memo(function HomeAccordionCard({ item, onPressItem }: HomeAccordionCardProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      createHomeAccordionCardThemedStyles({
        homeAccordionThumbSurface: colors.homeAccordionThumbSurface,
        homeAccordionThumbBorder: colors.homeAccordionThumbBorder,
        iconBackgroundDark: colors.iconBackgroundDark,
        figmaTextInverse: colors.figmaTextInverse,
      }),
    [colors]
  );

  return (
    <Pressable
      accessibilityRole='button'
      testID={`home-accordion-item-${item.listRowKey ?? item.id}`}
      onPress={() => onPressItem(item)}
      style={[homeAccordionCardStaticStyles.pressable, themed.pressable]}
    >
      <View style={homeAccordionCardStaticStyles.inner}>
        {item.image ? (
          <AppImage
            source={item.image}
            containerStyle={homeAccordionCardStaticStyles.imageContainer}
            imageStyle={homeAccordionCardStaticStyles.image}
          />
        ) : null}
        <View style={homeAccordionCardStaticStyles.footer}>
          <View style={[homeAccordionCardStaticStyles.scrim, themed.scrim]} pointerEvents='none' />
          <View style={homeAccordionCardStaticStyles.footerText}>
            <Typography
              variant='span'
              weight='semibold'
              numberOfLines={2}
              ellipsizeMode='tail'
              style={[homeAccordionCardStaticStyles.titleText, themed.title]}
            >
              {item.title}
            </Typography>
            <Typography
              variant='span'
              weight='regular'
              numberOfLines={2}
              ellipsizeMode='tail'
              style={[homeAccordionCardStaticStyles.subtitleText, themed.subtitle]}
            >
              {item.subtitle}
            </Typography>
          </View>
        </View>
      </View>
    </Pressable>
  );
});
