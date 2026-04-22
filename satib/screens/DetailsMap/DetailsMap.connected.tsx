import { APP_ROUTER } from '@/constants/ROUTER';
import { favoritesApi } from '@/api/ads/favoritesApi';
import { chatsApi } from '@/api/chats';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';
import { uiLogInfo, uiLogWarn } from '@/core/logger';
import { AppImage } from '@/components/Molecules/AppImage';
import { ListingPromoPill } from '@/components/Molecules/ListingPromoPill';
import { ListingImageGalleryModal } from '@/components/Organisms/ListingImageGalleryModal';
import {
  MAP_PRICE_BUBBLE_MARKER_ANCHOR,
  MapPriceBubbleMarker,
} from '@/components/Molecules/MapPriceBubbleMarker';
import type { AppStackParamList } from '@/navigation/types';
import { AppHeader } from '@/wrapper/AppHeader';
import { Typography } from '@/components/Typography';
import { colors as colorConstants } from '@/constants/Colors';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useFocusEffect } from '@react-navigation/native';
import { s, vs } from '@/utils/scale';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PressableLoveIsSvg } from '@/components/Molecules/HomeOfferCard/PressableLoveIsSvg';
import { useDetailsMapListingsStream } from './hooks/useDetailsMapListingsStream';
type Props = NativeStackScreenProps<AppStackParamList, 'DetailsMap'>;


export const DetailsMapScreen = memo(function DetailsMapScreen({ navigation, route }: Props) {
  const {
    latitude,
    longitude,
    address,
    priceLabel,
    title,
    urgentLabel,
    imageUris,
    sellerPhone,
    existingChatId,
    characteristicsLine,
    itemId,
  } = route.params;
  const stream = useDetailsMapListingsStream({
    source: route.params.source,
    query: route.params.query,
    initialItemId: route.params.initialItemId,
  });
  const streamMode = stream.streamMode;
  const activeStreamItem = streamMode ? stream.currentItem : null;
  const safeAddress = String(activeStreamItem?.address ?? address ?? '').trim();
  const safePriceLabel = String(activeStreamItem?.priceLabel ?? priceLabel ?? '').trim() || 'Цена не указана';
  const safeTitle = String(activeStreamItem?.title ?? title ?? '').trim();
  const safeUrgentLabel = String(activeStreamItem?.urgentLabel ?? urgentLabel ?? '').trim();
  const safeSellerPhone = String(activeStreamItem?.sellerPhone ?? sellerPhone ?? '').trim();
  const safeCharacteristics = String(activeStreamItem?.characteristicsLine ?? characteristicsLine ?? '').trim();
  const safeImageUris = (activeStreamItem?.imageUris ?? imageUris ?? []).map((uri) => String(uri ?? '').trim()).filter(Boolean);
  const safeItemId = String(activeStreamItem?.id ?? itemId ?? '').trim();
  const effectiveItemId = safeItemId || itemId;
  const safeLatitude = Number(activeStreamItem?.latitude ?? latitude ?? NaN);
  const safeLongitude = Number(activeStreamItem?.longitude ?? longitude ?? NaN);
  const fallbackLatitude = 41.2995;
  const fallbackLongitude = 69.2401;
  const hasActiveCoords = Number.isFinite(safeLatitude) && safeLatitude !== 0 && Number.isFinite(safeLongitude) && safeLongitude !== 0;
  const lastValidCoordsRef = useRef<{ latitude: number; longitude: number } | null>(null);
  if (hasActiveCoords) {
    lastValidCoordsRef.current = { latitude: safeLatitude, longitude: safeLongitude };
  }
  const mapLatitude = hasActiveCoords
    ? safeLatitude
    : (lastValidCoordsRef.current?.latitude ?? fallbackLatitude);
  const mapLongitude = hasActiveCoords
    ? safeLongitude
    : (lastValidCoordsRef.current?.longitude ?? fallbackLongitude);
  const mapRef = useRef<MapView | null>(null);
  const { height: screenHeight } = useWindowDimensions();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isImagesExpanded, setIsImagesExpanded] = useState(false);
  const [isGalleryVisible, setIsGalleryVisible] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isFavoriteLoading, setIsFavoriteLoading] = useState(false);
  const insets = useSafeAreaInsets();
  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => {
        showBottomTabs();
      };
    }, [hideBottomTabs, showBottomTabs])
  );

  useEffect(() => {
    uiLogInfo('details_map.open', {
      itemId: effectiveItemId,
      latitude,
      longitude,
      hasAddress: safeAddress.length > 0,
      imageCount: safeImageUris.length,
    });
    return () => {
      uiLogInfo('details_map.close', { itemId: effectiveItemId });
    };
  }, [effectiveItemId, safeAddress.length, safeImageUris.length, safeLatitude, safeLongitude]);

  useEffect(() => {
    if (!streamMode) return;
    uiLogInfo('details_map.stream.item_changed', {
      itemId: effectiveItemId,
      hasCoords: hasActiveCoords,
      latitude: hasActiveCoords ? safeLatitude : null,
      longitude: hasActiveCoords ? safeLongitude : null,
      markerLatitude: mapLatitude,
      markerLongitude: mapLongitude,
    });
  }, [effectiveItemId, hasActiveCoords, mapLatitude, mapLongitude, safeLatitude, safeLongitude, streamMode]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: { flex: 1, backgroundColor: colorConstants.mainColor.background },
        mapWrap: { flex: 1 },
        map: { flex: 1 },
        listingCard: {
          paddingBottom: insets.bottom + vs(14),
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
          // backgroundColor: colorConstants.footerLink.background,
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
          resizeMode:'cover'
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
        favoriteBtn: {
          position: 'absolute',
          right: s(12),
          top: vs(164),
          borderRadius: s(8),
          paddingHorizontal: s(8),
          paddingVertical: vs(4),
          backgroundColor: colorConstants.footerLink.background,
        },
        favoriteBtnText: {
          fontSize: s(11),
          lineHeight: vs(14),
          color: colorConstants.footerLink.text,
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
    [insets.bottom]
  );

  const onPressBack = () => {
    uiLogInfo('details_map.back.tap', { itemId: effectiveItemId });
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Details, { itemId: effectiveItemId, title: route.params.title });
  };

  const onPressCall = useCallback(() => {
    uiLogInfo('details_map.call.tap', { itemId: effectiveItemId, hasSellerPhone: Boolean(safeSellerPhone) });
    if (!safeSellerPhone) {
      uiLogWarn('details_map.call.blocked_missing_phone', { itemId: effectiveItemId });
      Alert.alert('Телефон', 'Номер продавца не указан');
      return;
    }
    const dialUrl = `tel:${safeSellerPhone}`;
    void Linking.canOpenURL(dialUrl)
      .then((supported) => {
        if (!supported) {
          Alert.alert('Телефон', 'Не удалось открыть звонок');
          return;
        }
        return Linking.openURL(dialUrl);
      })
      .catch(() => Alert.alert('Телефон', 'Не удалось открыть звонок'));
  }, [safeSellerPhone]);

  const openChatDialog = useCallback(
    (chatId: string) => {
      navigation.navigate(APP_ROUTER.Chats, {
        screen: APP_ROUTER.ChatDialog,
        params: {
          chatId,
          title: safeTitle || 'Объявление',
          listingId: effectiveItemId,
        },
      });
    },
    [effectiveItemId, navigation, safeTitle]
  );

  const onPressChat = useCallback(() => {
    if (!effectiveItemId) return;
    uiLogInfo('details_map.chat.tap', { itemId: effectiveItemId, hasExistingChatId: Boolean(String(existingChatId ?? '').trim()) });
    const existing = String(existingChatId ?? '').trim();
    if (existing) {
      openChatDialog(existing);
      return;
    }
    void chatsApi
      .createChat(effectiveItemId)
      .then((resp) => {
        const chatId = String(resp.chatId ?? resp.id ?? '').trim();
        if (!chatId) {
          Alert.alert('Чат', 'Не удалось открыть чат');
          return;
        }
        openChatDialog(chatId);
      })
      .catch((err: unknown) => {
        const message = joinHttpErrorMessage(getHttpErrorDto(err)?.message) || 'Не удалось открыть чат';
        Alert.alert('Чат', message);
      });
  }, [effectiveItemId, existingChatId, openChatDialog]);

  useEffect(() => {
    if (!effectiveItemId) return;
    let mounted = true;
    void favoritesApi
      .check(effectiveItemId)
      .then((resp) => {
        if (!mounted) return;
        setIsFavorite(Boolean(resp.isFavorite));
      })
      .catch(() => {
        if (!mounted) return;
        setIsFavorite(false);
      });
    return () => {
      mounted = false;
    };
  }, [effectiveItemId]);

  const onToggleFavorite = useCallback(() => {
    if (!effectiveItemId) return;
    if (isFavoriteLoading) return;
    uiLogInfo('details_map.favorite.tap', { itemId: effectiveItemId, nextFavorite: !isFavorite });
    setIsFavoriteLoading(true);
    const task = isFavorite ? favoritesApi.remove(effectiveItemId) : favoritesApi.add(effectiveItemId);
    void task
      .then(() => {
        setIsFavorite((prev) => !prev);
      })
      .catch((err: unknown) => {
        uiLogWarn('details_map.favorite.failed', {
          itemId: effectiveItemId,
          error: joinHttpErrorMessage(getHttpErrorDto(err)?.message) || 'unknown',
        });
        const message = joinHttpErrorMessage(getHttpErrorDto(err)?.message) || 'Не удалось обновить избранное';
        Alert.alert('Избранное', message);
      })
      .finally(() => {
        setIsFavoriteLoading(false);
      });
  }, [effectiveItemId, isFavorite, isFavoriteLoading]);

  const favoriteA11yLabel = isFavorite ? 'Удалить из избранного' : 'Добавить в избранное';
  const favoriteTestID = `details-map-favorite-${effectiveItemId}`;

  const mapPadding = useMemo(
    () => ({
      top: 0,
      right: 0,
      left: 0,
      // Центр камеры становится на высоте 1/3 экрана.
      bottom: Math.round(screenHeight / 3),
    }),
    [screenHeight]
  );

  const focusMarkerToTopThird = useCallback(() => {
    uiLogInfo('details_map.marker.focus_top_third', { itemId: effectiveItemId });
    mapRef.current?.animateCamera(
      {
        center: { latitude: mapLatitude, longitude: mapLongitude },
      },
      { duration: 280 }
    );
  }, [effectiveItemId, mapLatitude, mapLongitude]);

  useEffect(() => {
    if (!Number.isFinite(mapLatitude) || !Number.isFinite(mapLongitude)) return;
    mapRef.current?.animateCamera(
      {
        center: { latitude: mapLatitude, longitude: mapLongitude },
      },
      { duration: 220 }
    );
  }, [mapLatitude, mapLongitude]);

  const onPressMarker = useCallback(() => {
    uiLogInfo('details_map.marker.tap', { itemId: effectiveItemId, hasImages: safeImageUris.length > 0 });
    if (safeImageUris.length === 0) return;
    setIsImagesExpanded(true);
    focusMarkerToTopThird();
  }, [focusMarkerToTopThird, safeImageUris.length]);

  const onPressCard = useCallback(() => {
    uiLogInfo('details_map.card.tap', { itemId: effectiveItemId, hasImages: safeImageUris.length > 0 });
    if (safeImageUris.length > 0) {
      const startIndex = Math.max(0, Math.min(activeImageIndex, safeImageUris.length - 1));
      setGalleryStartIndex(startIndex);
      setIsGalleryVisible(true);
      return;
    }
    focusMarkerToTopThird();
  }, [activeImageIndex, focusMarkerToTopThird, safeImageUris.length]);

  return (
    <View style={styles.root}>
      <AppHeader title='' canGoBack onPressBack={onPressBack} />
      <View style={styles.mapWrap}>
        <MapView
          ref={mapRef}
          style={styles.map}
          mapPadding={mapPadding}
          initialRegion={{
            latitude: mapLatitude,
            longitude: mapLongitude,
            latitudeDelta: 0.012,
            longitudeDelta: 0.012,
          }}
          onMapReady={() => {
            uiLogInfo('details_map.map.ready', { itemId: effectiveItemId });
            focusMarkerToTopThird();
          }}
          onPress={() => {
            uiLogInfo('details_map.map.tap', { itemId: effectiveItemId, imagesExpanded: isImagesExpanded });
            setIsImagesExpanded(false);
          }}
        >
          <Marker
            coordinate={{ latitude: mapLatitude, longitude: mapLongitude }}
            draggable={false}
            anchor={MAP_PRICE_BUBBLE_MARKER_ANCHOR}
            onPress={onPressMarker}
          >
            <MapPriceBubbleMarker label={safePriceLabel} />
          </Marker>
        </MapView>
        <Pressable style={styles.listingCard} onPress={onPressCard}>
          {streamMode ? (
            <View style={[styles.actionsRow, { marginTop: 0, marginBottom: vs(6) }]}>
              <Pressable
                style={[styles.actionBtn, styles.chatBtn]}
                onPress={stream.goPrev}
              >
                <Typography weight='medium' style={styles.actionText}>
                  Назад
                </Typography>
              </Pressable>
              <Pressable
                style={[styles.actionBtn, styles.callBtn]}
                onPress={stream.goNext}
              >
                <Typography weight='medium' style={styles.actionText}>
                  Вперед
                </Typography>
              </Pressable>
            </View>
          ) : null}
          {streamMode && stream.isInitLoading ? (
            <Typography style={styles.imagesCollapsedHint}>Загрузка объявлений…</Typography>
          ) : null}
          {streamMode && stream.error ? (
            <Typography style={styles.imagesCollapsedHint}>{stream.error}</Typography>
          ) : null}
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
                  setActiveImageIndex(page);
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
              <Pressable
                onPress={() => {
                  uiLogInfo('details_map.images.expand_from_hint', { itemId: effectiveItemId });
                  setIsImagesExpanded(true);
                }}
              >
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
        <ListingImageGalleryModal
          visible={isGalleryVisible}
          imageUris={safeImageUris}
          initialIndex={galleryStartIndex}
          onRequestClose={() => setIsGalleryVisible(false)}
        />
      </View>
    </View>
  );
});

