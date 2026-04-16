import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { MapMarkerCardItemVm } from '@/core/maps/fabric';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppImage } from '../AppImage';
import { PressableLoveIsSvg } from '../HomeOfferCard/PressableLoveIsSvg';
import { categoryFiltersMapPickerMarkerCardStyles as styles } from './CategoryFiltersMapPickerMarkerCard.styles';

type CategoryFiltersMapPickerMarkerCardItemProps = {
  item: MapMarkerCardItemVm;
  cardWidth: number;
  emptyMediaLabel: string;
  callLabel: string;
  chatLabel: string;
  onMarkerCardCallPress?: (itemId: string) => void;
  onMarkerCardChatPress?: (itemId: string) => void;
};

export const CategoryFiltersMapPickerMarkerCardItem = memo(function CategoryFiltersMapPickerMarkerCardItem({
  item,
  cardWidth,
  emptyMediaLabel,
  callLabel,
  chatLabel,
  onMarkerCardCallPress,
  onMarkerCardChatPress,
}: CategoryFiltersMapPickerMarkerCardItemProps) {
  const theme = useTheme<AppRestyleTheme>();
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
        markerCardTitleTextBlock: {
          flex: 1,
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
        mediaImage: {
          width: '100%',
          height: '100%',
        },
        favoriteBtn: {
          width: vs(32),
          height: vs(32),
          borderRadius: vs(16),
          borderWidth: 1,
          borderColor: theme.colors.mapPickerChromeBorder,
          backgroundColor: theme.colors.mapPickerChromeSurfaceStrong,
          alignItems: 'center',
          justifyContent: 'center',
        },
        actionRow: {
          flexDirection: 'row',
          gap: vs(8),
          marginTop: vs(8),
        },
        markerCardMediaItemWidth: {
          width: cardWidth,
        },
      }),
    [cardWidth, theme.colors]
  );

  return (
    <View style={[styles.markerCardSlide, { width: cardWidth }]}>
      <View style={[styles.markerCardMedia, themed.markerCardMedia]}>
        {item.mediaUrls.length > 0 ? (
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            {item.mediaUrls.map((mediaUrl, mediaIndex) => (
              <View
                key={`${item.id}-media-${mediaIndex}`}
                style={[styles.markerCardMediaItem, themed.markerCardMediaItem, themed.markerCardMediaItemWidth]}
              >
                <AppImage
                source={{ uri: mediaUrl }}
                containerStyle={themed.markerCardMediaItemWidth}
                imageStyle={themed.mediaImage}
                contentFit='cover'
                />
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={[styles.markerCardMediaItem, themed.markerCardMediaItem, themed.markerCardMediaItemWidth]}>
            <Typography variant='caption' style={styles.markerCardMediaLabel}>
              {emptyMediaLabel}
            </Typography>
          </View>
        )}
      </View>
      <View style={[styles.markerCardBody, themed.markerCardBody]}>
        <Typography weight='semibold' style={themed.markerCardPriceText}>
          {item.priceLabel}
        </Typography>
        <View style={styles.markerCardTitleRow}>
          <Typography
            variant='body'
            style={[themed.markerCardTitleText, themed.markerCardTitleTextBlock]}
            weight='semibold'
            numberOfLines={2}
          >
            {item.title}
          </Typography>
          <PressableLoveIsSvg
            favoriteA11yLabel='Добавить в избранное'
            onPressFavorite={() => {}}
            testID={`category-map-picker-card-favorite-${item.id}`}
            isFavorite={item.isFavorite}
            size={25}
          />
        </View>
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
        <View style={themed.actionRow}>
          <CtaButton
            testID={`category-map-picker-card-call-${item.id}`}
            label={callLabel}
            variant='modalPrimary'
            size='s'
            fullWidth
            disabled={!item.canCall}
            onPress={() => onMarkerCardCallPress?.(item.id)}
          />
          <CtaButton
            testID={`category-map-picker-card-chat-${item.id}`}
            label={chatLabel}
            variant='modalSecondary'
            size='s'
            fullWidth
            onPress={() => onMarkerCardChatPress?.(item.id)}
          />
        </View>
      </View>
    </View>
  );
});

