import { AppImage } from '@/components/Molecules/AppImage';
import { PressableLoveIsSvg } from '@/components/Molecules/HomeOfferCard/PressableLoveIsSvg';
import { ListingPromoPill } from '@/components/Molecules/ListingPromoPill';
import { Typography } from '@/components/Typography';
import { colors as colorConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';
import { memo, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

type DetailsMapListingCardProps = {
  safeImageUris: string[];
  isImagesExpanded: boolean;
  activeImageIndex: number;
  safeUrgentLabel: string;
  favoriteA11yLabel: string;
  favoriteTestID: string;
  isFavorite: boolean;
  safePriceLabel: string;
  safeTitle: string;
  safeCharacteristics: string;
  safeAddress: string;
  bottomInset: number;
  onPressCard: () => void;
  onExpandImages: () => void;
  onToggleFavorite: () => void;
  onPressCall: () => void;
  onPressChat: () => void;
  onActiveImageIndexChange: (nextIndex: number) => void;
};

export const DetailsMapListingCard = memo(function DetailsMapListingCard({
  safeImageUris,
  isImagesExpanded,
  activeImageIndex,
  safeUrgentLabel,
  favoriteA11yLabel,
  favoriteTestID,
  isFavorite,
  safePriceLabel,
  safeTitle,
  safeCharacteristics,
  safeAddress,
  bottomInset,
  onPressCard,
  onExpandImages,
  onToggleFavorite,
  onPressCall,
  onPressChat,
  onActiveImageIndexChange,
}: DetailsMapListingCardProps) {
  const styles = useMemo(
    () =>
      StyleSheet.create({
        listingCard: {
          paddingBottom: bottomInset + vs(14),
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingHorizontal: s(12),
          paddingTop: vs(10),
          backgroundColor: colorConstants.mainColor.background,
          overflow: 'hidden',
        },
        imageRow: {
          height: vs(80),
          borderRadius: s(8),
          overflow: 'hidden',
        },
        imageScrollContent: {
          alignItems: 'stretch',
        },
        imageSlide: {
          width: s(90),
          height: vs(80),
          marginRight: s(6),
          borderRadius: s(8),
          overflow: 'hidden',
          borderWidth: 3,
          borderColor: colorConstants.external.text,
        },
        image: {
          width: '100%',
          height: '100%',
          resizeMode: 'cover',
        },
        urgentBadgeWrap: {
          position: 'absolute',
          top: vs(5),
          left: s(5),
          zIndex: 5,
        },
        dotsRow: {
          position: 'absolute',
          alignSelf: 'center',
          bottom: vs(8),
          flexDirection: 'row',
          gap: s(4),
        },
        dot: {
          width: s(6),
          height: s(6),
          borderRadius: s(3),
          backgroundColor: colorConstants.footerLink.text,
        },
        dotActive: {
          width: s(14),
          backgroundColor: colorConstants.footerLink.text,
        },
        listingTitleText: {
          marginTop: vs(8),
          fontSize: s(16),
          lineHeight: vs(17),
          color: colorConstants.external.text,
        },
        listingPriceText: {
          alignSelf: 'flex-start',
          marginTop: vs(10),
          paddingHorizontal: s(10),
          paddingVertical: vs(2),
          borderRadius: s(8),
          fontSize: s(12),
          lineHeight: vs(12),
          color: colorConstants.mainColor.text,
          backgroundColor: '#F2DA7B',
        },
        characteristicsText: {
          marginTop: vs(8),
          fontSize: s(14),
          lineHeight: vs(19),
          color: colorConstants.footerLink.text,
        },
        addressText: {
          marginTop: vs(4),
          fontSize: s(12),
          lineHeight: vs(14),
          color: colorConstants.footerLink.text,
        },
        imagesCollapsedHint: {
          marginTop: vs(6),
          fontSize: s(12),
          lineHeight: vs(14),
          color: colorConstants.external.text,
        },
        actionsRow: {
          marginTop: vs(12),
          flexDirection: 'row',
          gap: s(8),
        },
        actionBtn: {
          flex: 1,
          borderRadius: s(10),
          paddingVertical: vs(11),
          alignItems: 'center',
          justifyContent: 'center',
        },
        callBtn: {
          backgroundColor: '#63C57A',
        },
        chatBtn: {
          backgroundColor: '#4DA3E6',
        },
        actionText: {
          color: '#FFFFFF',
          fontSize: s(12),
          lineHeight: vs(17),
        },
      }),
    [bottomInset],
  );

  return (
    <Pressable style={styles.listingCard} onPress={onPressCard}>
      {safeImageUris.length > 0 ? (
        isImagesExpanded ? (
          <View style={styles.imageRow}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.imageScrollContent}
              onMomentumScrollEnd={(event) => {
                const offsetX = event.nativeEvent.contentOffset.x;
                const page = Math.round(offsetX / s(170));
                onActiveImageIndexChange(page);
              }}
            >
              {safeImageUris.map((uri, index) => (
                <View key={`${uri}-${index}`} style={[styles.imageSlide]}>
                  <AppImage source={{ uri }} containerStyle={styles.image} imageStyle={styles.image} />
                </View>
              ))}
            </ScrollView>
            {safeUrgentLabel ? (
              <View style={styles.urgentBadgeWrap}>
                <ListingPromoPill
                  label={safeUrgentLabel}
                  iconKind='lightning'
                  sizePreset='cover'
                  testID='details-map-urgent'
                />
              </View>
            ) : null}
            {safeImageUris.length > 1 ? (
              <View style={styles.dotsRow}>
                {safeImageUris.map((_, index) => (
                  <View key={`dot-${index}`} style={[styles.dot, index === activeImageIndex && styles.dotActive]} />
                ))}
              </View>
            ) : null}
          </View>
        ) : (
          <Pressable onPress={onExpandImages}>
            <Typography style={styles.imagesCollapsedHint}>Посмотреть фото</Typography>
          </Pressable>
        )
      ) : null}
      <PressableLoveIsSvg
        favoriteA11yLabel={favoriteA11yLabel}
        onPressFavorite={onToggleFavorite}
        testID={favoriteTestID}
        size={s(20)}
        isFavorite={isFavorite}
      />
      <Typography weight='medium' style={styles.listingPriceText}>
        {safePriceLabel}
      </Typography>
      {safeTitle.length > 0 ? (
        <Typography weight='medium' style={styles.listingTitleText} numberOfLines={2}>
          {safeTitle}
        </Typography>
      ) : null}
      {safeCharacteristics.length > 0 ? (
        <Typography weight='medium' style={styles.characteristicsText} numberOfLines={1}>
          {safeCharacteristics}
        </Typography>
      ) : null}
      <Typography weight='medium' style={styles.addressText}>
        {safeAddress.length > 0 ? safeAddress : 'Адрес не указан'}
      </Typography>
      <View style={styles.actionsRow}>
        <Pressable style={[styles.actionBtn, styles.callBtn]} onPress={onPressCall}>
          <Typography weight='medium' style={styles.actionText}>
            Позвонить
          </Typography>
        </Pressable>
        <Pressable style={[styles.actionBtn, styles.chatBtn]} onPress={onPressChat}>
          <Typography weight='medium' style={styles.actionText}>
            Написать
          </Typography>
        </Pressable>
      </View>
    </Pressable>
  );
});
