import { Typography } from '@/components/Typography';
import type { MapMarkerCardStackVm } from '@/core/maps/fabric';
import type { AppRestyleTheme } from '@/theme';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { vs } from '@/utils/scale';
import { categoryFiltersMapPickerMarkerCardStyles as styles } from './CategoryFiltersMapPickerMarkerCard.styles';

type CategoryFiltersMapPickerMarkerCardProps = {
  markerCardStack?: MapMarkerCardStackVm;
  cardWidth: number;
  emptyMediaLabel: string;
  onMarkerCardIndexChange?: (index: number) => void;
};

export const CategoryFiltersMapPickerMarkerCard = memo(function CategoryFiltersMapPickerMarkerCard({
  markerCardStack,
  cardWidth,
  emptyMediaLabel,
  onMarkerCardIndexChange,
}: CategoryFiltersMapPickerMarkerCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const pagerRef = useRef<ScrollView | null>(null);

  const themed = useMemo(
    () =>
      StyleSheet.create({
        markerCardMedia: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceMuted,
        },
        markerCardMediaItem: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceMuted,
        },
        markerCardBody: {
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
        },
        markerCardPriceText: {
          fontSize: vs(14),
          fontWeight: '600',
          lineHeight: vs(16),
          color: theme.colors.mapPickerTextPrimary,
        },
        markerCardTitleText: {
          fontSize: vs(16),
          fontWeight: '600',
          lineHeight: vs(18),
          color: theme.colors.ctaPrimaryBg,
        },
        markerCardMetaText: {
          fontSize: vs(12),
          fontWeight: '600',
          lineHeight: vs(16),
          color: theme.colors.mapPickerTextPrimary,
        },
        markerCardLocationText: {
          fontSize: vs(12),
          fontWeight: '600',
          lineHeight: vs(16),
          color: theme.colors.mapPickerTextMuted,
        },
      }),
    [theme]
  );
  const sizeStyles = useMemo(
    () =>
      StyleSheet.create({
        markerCardSlideWidth: {
          width: cardWidth,
        },
        markerCardMediaItemWidth: {
          width: cardWidth,
        },
      }),
    [cardWidth]
  );

  const onCardScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!onMarkerCardIndexChange) {
        return;
      }
      const offsetX = event.nativeEvent.contentOffset?.x ?? 0;
      const index = Math.round(offsetX / cardWidth);
      onMarkerCardIndexChange(index);
    },
    [cardWidth, onMarkerCardIndexChange]
  );

  useEffect(() => {
    if (!markerCardStack?.isVisible || markerCardStack.items.length === 0) {
      return;
    }
    const maxIndex = Math.max(0, markerCardStack.items.length - 1);
    const normalizedIndex = Math.min(Math.max(markerCardStack.activeIndex, 0), maxIndex);
    pagerRef.current?.scrollTo({
      x: normalizedIndex * cardWidth,
      y: 0,
      animated: false,
    });
  }, [cardWidth, markerCardStack]);

  if (!markerCardStack?.isVisible || markerCardStack.items.length === 0) {
    return null;
  }

  return (
    <View testID='category-map-picker-marker-card' style={styles.markerCardOverlay}>
      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        testID='category-map-picker-marker-card-pager'
        onMomentumScrollEnd={onCardScrollEnd}
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth}
        decelerationRate='fast'
      >
        {markerCardStack.items.map((item) => (
          <View key={item.id} style={[styles.markerCardSlide, sizeStyles.markerCardSlideWidth]}>
            <View style={[styles.markerCardMedia, themed.markerCardMedia]}>
              {item.mediaUrls.length > 0 ? (
                <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
                  {item.mediaUrls.map((mediaUrl, mediaIndex) => (
                    <View
                      key={`${item.id}-media-${mediaIndex}`}
                      style={[styles.markerCardMediaItem, themed.markerCardMediaItem, sizeStyles.markerCardMediaItemWidth]}
                    >
                      <Typography variant='caption' style={styles.markerCardMediaLabel}>
                        {mediaUrl}
                      </Typography>
                    </View>
                  ))}
                </ScrollView>
              ) : (
                <View style={[styles.markerCardMediaItem, themed.markerCardMediaItem, sizeStyles.markerCardMediaItemWidth]}>
                  <Typography variant='caption' style={styles.markerCardMediaLabel}>
                    {emptyMediaLabel}
                  </Typography>
                </View>
              )}
            </View>
            <View style={[styles.markerCardBody, themed.markerCardBody]}>
              <Typography variant='heading2' weight='medium' style={themed.markerCardPriceText}>
                {item.priceLabel}
              </Typography>
              <Typography variant='body' style={themed.markerCardTitleText} weight='semibold' numberOfLines={2}>
                {item.title}
              </Typography>
              {item.metaLine.length > 0 ? (
                <Typography variant='caption' style={themed.markerCardMetaText} numberOfLines={1}>
                  {item.metaLine}
                </Typography>
              ) : null}
              {item.locationLine.length > 0 ? (
                <Typography variant='caption' style={themed.markerCardLocationText} numberOfLines={1}>
                  {item.locationLine}
                </Typography>
              ) : null}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
});
