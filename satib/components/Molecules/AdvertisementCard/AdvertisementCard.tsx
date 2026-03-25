import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SymbolView } from 'expo-symbols';

import { AdvertisementCountsRow } from '@/components/Molecules/AdvertisementCountsRow';
import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';

import type { AdvertisementCardProps } from './AdvertisementCard.types';

const FALLBACK_IMAGE = require('@/assets/images/downloadImage.png');

function createAdvertisementCardStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.advertisementCardSurface,
      borderRadius: 16,
      padding: 12,
    },
    moreButton: {
      position: 'absolute',
      top: 8,
      right: 8,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    imageMetaRow: {
      flexDirection: 'row',
      gap: 12,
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
      fontSize: 12,
      fontWeight: '500',
      color: colors.advertisementModerationBadgeText,
    },
    cardMeta: {
      flex: 1,
      paddingTop: 4,
    },
    title: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.advertisementListItemPrice,
    },
    price: {
      marginTop: 8,
      fontSize: 16,
      fontWeight: '800',
      color: colors.advertisementListItemPrice,
    },
    secondaryText: {
      marginTop: 4,
      fontSize: 12,
      color: colors.advertisementListItemSecondary,
    },
    advertiseRow: {
      marginTop: 12,
    },
    advertiseButton: {
      height: 38,
      borderRadius: 12,
      backgroundColor: colors.advertisementPromoteCtaBg,
      justifyContent: 'center',
      paddingHorizontal: 12,
    },
    advertiseInner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },
    advertiseText: {
      color: colors.advertisementPromoteCtaLabel,
      fontSize: 14,
      fontWeight: '700',
    },
    moderationBottomRow: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    moderationEditBar: {
      flex: 1,
      height: 40,
      borderRadius: 12,
      backgroundColor: colors.advertisementSecondaryBarBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    moderationEditText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.advertisementSecondaryBarText,
    },
    deleteButton: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: colors.advertisementSecondaryBarBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export const AdvertisementCard = memo(function AdvertisementCard({
  item,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
}: AdvertisementCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createAdvertisementCardStyles(theme.colors), [theme.colors]);
  const glyphMuted = theme.colors.advertisementCardActionGlyph;
  const promoteGlyph = theme.colors.advertisementPromoteCtaGlyph;

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <Pressable
        accessibilityRole='button'
        testID={`advertisement-more-${item.id}`}
        onPress={() => onPressMore(item.id)}
        style={styles.moreButton}
      >
        <SymbolView name={'ellipsis' as any} size={16} tintColor={glyphMuted} />
      </Pressable>

      <View style={styles.imageMetaRow}>
        <View style={styles.imageWrap}>
          <View
            style={item.status === 'moderation' ? styles.moderationBadge : styles.moderationBadgeHidden}
          >
            <Text style={styles.moderationBadgeText}>На модерации</Text>
          </View>

          <AppImage source={FALLBACK_IMAGE} containerStyle={styles.imageFallback} imageStyle={styles.imageFallback} contentFit='cover' />
        </View>

        <View style={styles.cardMeta}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>

          <Text style={styles.price}>{item.priceText}</Text>
          <Text style={styles.secondaryText}>{item.locationText}</Text>
          <Text style={styles.secondaryText}>{item.activeText}</Text>

          <AdvertisementCountsRow counts={item.counts} />

          {item.status === 'active' ? (
            <View style={styles.advertiseRow}>
              <Pressable
                accessibilityRole='button'
                testID={`advertisement-advertise-${item.id}`}
                onPress={() => onPressAdvertise(item.id)}
                style={styles.advertiseButton}
              >
                <View style={styles.advertiseInner}>
                  <SymbolView name={'bolt.fill' as any} size={16} tintColor={promoteGlyph} />
                  <Text style={styles.advertiseText}>Рекламировать</Text>
                </View>
              </Pressable>
            </View>
          ) : null}

          {item.status === 'moderation' ? (
            <View style={styles.moderationBottomRow}>
              <Pressable
                accessibilityRole='button'
                testID={`advertisement-edit-${item.id}`}
                onPress={() => onPressEdit(item.id)}
                style={styles.moderationEditBar}
              >
                <Text style={styles.moderationEditText}>Редактировать</Text>
              </Pressable>
              <Pressable
                accessibilityRole='button'
                testID={`advertisement-delete-${item.id}`}
                onPress={() => onPressDelete(item.id)}
                style={styles.deleteButton}
              >
                <SymbolView name={'trash' as any} size={16} tintColor={glyphMuted} />
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
});
