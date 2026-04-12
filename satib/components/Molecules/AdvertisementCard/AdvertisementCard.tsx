import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SymbolView } from 'expo-symbols';

import { AdvertisementCountsRow } from '@/components/Molecules/AdvertisementCountsRow';
import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';

import type { AdvertisementCardProps } from './AdvertisementCard.types';
import { CtaButton } from '../CtaButton';
import { SvgXml } from 'react-native-svg';

const FALLBACK_IMAGE = require('@/assets/images/playstore-icon.png');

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
      gap: 8,
      flex:1,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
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
      flex:1,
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

const svgPromoteGlyph = `
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.3615 7.81584C10.2787 7.81584 10.2115 7.74868 10.2115 7.66584V1.95288C10.2115 1.80843 10.0274 1.74745 9.94119 1.86333L4.19558 9.58531C4.01151 9.8327 4.18808 10.1842 4.49644 10.1842H7.63847C7.72131 10.1842 7.78847 10.2513 7.78847 10.3342V16.0471C7.78847 16.1916 7.97259 16.2525 8.05881 16.1367L13.8044 8.41469C13.9885 8.1673 13.8119 7.81584 13.5036 7.81584H10.3615Z" stroke="white" stroke-width="1.125"/>
</svg>
`
const svgEditGlyph = `
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.94452 2.70041L3.78702 9.21791C3.55452 9.46541 3.32952 9.95291 3.28452 10.2904L3.00702 12.7204C2.90952 13.5979 3.53952 14.1979 4.40952 14.0479L6.82452 13.6354C7.16202 13.5754 7.63452 13.3279 7.86702 13.0729L14.0245 6.55541C15.0895 5.43041 15.5695 4.14791 13.912 2.58041C12.262 1.02791 11.0095 1.57541 9.94452 2.70041Z" stroke="#45484B" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.91797 3.78906C9.24047 5.85906 10.9205 7.44156 13.0055 7.65156" stroke="#45484B" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.25 16.5H15.75" stroke="#45484B" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`
const svgTrashGlyph = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.20886 7.27848C3.50477 6.33969 4.17462 5 5.3481 5H14.6519C15.8254 5 16.4952 6.3397 15.7911 7.27848C15.2776 7.9632 15 8.796 15 9.6519V15C15 16.8409 13.5076 18.3333 11.6667 18.3333H8.33333C6.49238 18.3333 5 16.8409 5 15V9.6519C5 8.796 4.7224 7.9632 4.20886 7.27848Z" stroke="#45484B" stroke-width="1.25"/>
<path d="M11.667 14.166L11.667 9.16602" stroke="#45484B" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.33301 14.166L8.33301 9.16602" stroke="#45484B" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.3337 5L12.8802 3.63962C12.6533 2.95905 12.0164 2.5 11.2991 2.5H8.70159C7.98421 2.5 7.34731 2.95905 7.12045 3.63962L6.66699 5" stroke="#45484B" stroke-width="1.25" stroke-linecap="round"/>
</svg>
`

export const AdvertisementCard = memo(function AdvertisementCard({
  item,
  copy,
  onPressAdvertise,
  onPressEdit,
  onPressDelete,
  onPressMore,
}: AdvertisementCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createAdvertisementCardStyles(theme.colors), [theme.colors]);
  const glyphMuted = theme.colors.advertisementCardActionGlyph;

  return (
    <View style={styles.card} testID={`advertisement-card-${item.id}`}>
      <View style={styles.imageMetaRow}>
        <View style={styles.imageWrap}>
          <View
            style={item.status === 'moderation' ? styles.moderationBadge : styles.moderationBadgeHidden}
          >
            <Text style={styles.moderationBadgeText}>{copy.moderationBadge}</Text>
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
                testID={`advertisement-more-${item.id}`}
                onPress={() => onPressMore(item.id)}
                style={styles.moreButton}
              >
                <SymbolView name={'ellipsis' as any} size={16} tintColor={glyphMuted} />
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
      </View>
    </View>
  );
});
