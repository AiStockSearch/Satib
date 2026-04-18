import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { vs } from '@/utils/scale';

import { SymbolView } from 'expo-symbols';

import { AdvertisementCountsRow } from '@/components/Molecules/AdvertisementCountsRow';
import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import type { AdvertisementCardProps } from './AdvertisementCard.types';
import { CtaButton } from '../CtaButton';
import { SvgXml } from 'react-native-svg';

import { FALLBACK_IMAGE } from '@/constants/favorites';
import { svgPromoteGlyph, svgEditGlyph, svgTrashGlyph } from './svgPromoteGlyph';

function createAdvertisementCardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.advertisementCardSurface,
      borderRadius: 16,
      padding: 12,
    },
    moreButton: {
      borderWidth: 1,
      borderColor: colors.figmaBgTertiary,
      borderRadius: 6,
      backgroundColor: colors.figmaBgTertiary,
      width: 45,
      height: 45,
      alignItems: 'center',
      justifyContent: 'center',
    },
    imageMetaRow: {
      flexDirection: 'row',
      gap: 12,
      minHeight: 122,
    },
    imageWrap: {
      width: 92,
      height: 92,
      borderRadius: 12,
      backgroundColor: colors.advertisementCardMediaOverlay,
      overflow: 'hidden',
      position: 'relative',
    },
    imageFallback: {
      flex: 1,
      overflow: 'hidden',
      borderRadius: vs(8),
      backgroundColor: colors.advertisementCardMediaOverlay,
    },
    moderationBadge: {
      position: 'absolute',
      top: 6,
      left: 6,
      right: 6,
      height: 26,
      borderRadius: 13,
      backgroundColor: colors.advertisementModerationBadgeBg,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 6,
    },
    moderationBadgeHidden: {
      display: 'none',
    },
    moderationBadgeText: {
      color: colors.advertisementModerationBadgeText,
    },
    cardMeta: {
      flex: 1,
      minWidth: 0,
    },
    title: {
      color: colors.advertisementListItemPrice,
    },
    priceBlock: {
      marginVertical: 4,
    },
    price: {
      marginTop: 8,
      color: colors.advertisementListItemPrice,
    },
    secondaryText: {
      color: colors.advertisementListItemSecondary,
    },
    countsSlot: {
      minHeight: 60,
      marginVertical: 12,
    },
    advertiseRow: {
      gap: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    secondaryBlock: {
      marginVertical: 4,
      gap: 4,
    },
    moderationBottomRow: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
  });
}
type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];

const MORE_MENU_SYMBOL: SymbolViewName = {
  ios: 'ellipsis',
  android: 'more_horiz',
  web: 'more_horiz',
};

export const AdvertisementCard = memo(function AdvertisementCard({
  item,
  copy,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
  onPressTitle,
}: AdvertisementCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createAdvertisementCardStyles(theme.colors), [theme.colors]);
  const glyphMuted = theme.colors.advertisementCardActionGlyph;

  const titleTypography = (
    <Typography variant='t' weight='medium' style={styles.title} numberOfLines={2}>
      {item.title}
    </Typography>
  );

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <View style={styles.imageMetaRow}>
        <View style={styles.imageWrap}>
          <View
            style={item.status === 'moderation' ? styles.moderationBadge : styles.moderationBadgeHidden}
          >
            <Typography variant='caption' weight='medium' style={styles.moderationBadgeText}>
              {copy.moderationBadge}
            </Typography>
          </View>

          <AppImage
            source={FALLBACK_IMAGE}
            containerStyle={styles.imageFallback}
            imageStyle={styles.imageFallback}
            contentFit='cover'
          />
        </View>

        <View style={styles.cardMeta}>
          {onPressTitle ? (
            <Pressable
              accessibilityRole='button'
              accessibilityLabel={item.title}
              testID={`advertisement-title-${item.id}`}
              onPress={() => onPressTitle(item)}
            >
              {titleTypography}
            </Pressable>
          ) : (
            titleTypography
          )}

          <View style={styles.priceBlock}>
            <Typography variant='t' weight='extraBold' style={styles.price}>
              {item.priceText}
            </Typography>
          </View>

          <View style={styles.secondaryBlock}>
            <Typography variant='button' weight='regular' style={styles.secondaryText}>
              {item.locationText}
            </Typography>
            <Typography variant='button' weight='regular' style={styles.secondaryText}>
              {item.activeText}
            </Typography>
          </View>
        </View>
      </View>

      <View style={styles.countsSlot}>
        <AdvertisementCountsRow counts={item.counts} />
      </View>

      {item.status === 'active' ? (
        <View style={styles.advertiseRow}>
          <CtaButton
            flex={true}
            label={copy.advertiseCta}
            leftSlot={<SvgXml xml={svgPromoteGlyph} width={18} height={18} />}
            onPress={() => onPressAdvertise(item.id)}
            variant='successSolid'
            size='s'
          />
          <Pressable
            accessibilityRole='button'
            accessibilityLabel={copy.moreMenuA11yLabel}
            testID={`advertisement-more-${item.id}`}
            onPress={() => onPressMore(item.id)}
            style={styles.moreButton}
          >
            <SymbolView name={MORE_MENU_SYMBOL} size={16} tintColor={glyphMuted} />
          </Pressable>
        </View>
      ) : null}

      {item.status === 'moderation' ? (
        <View style={styles.moderationBottomRow}>
          <CtaButton
            flex={true}
            label={copy.editCta}
            leftSlot={<SvgXml xml={svgEditGlyph} width={18} height={18} />}
            onPress={() => onPressEdit(item.id)}
            variant='secondary'
            size='s'
          />
          <Pressable
            accessibilityRole='button'
            testID={`advertisement-delete-${item.id}`}
            onPress={() => onPressDelete(item.id)}
            style={styles.moreButton}
          >
            <SvgXml xml={svgTrashGlyph} width={18} height={18} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
});
