import React, { memo, useMemo } from 'react';
import { Trans } from '@lingui/macro';
import { StyleSheet, View } from 'react-native';
import type { Region } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DetailsMapListingCard } from '@/components/Organisms/DetailsMapListingCard/DetailsMapListingCard';
import { DetailsMapCardOverlayState } from '@/components/Organisms/DetailsMapCardOverlayState/DetailsMapCardOverlayState';
import { ListingImageGalleryModal } from '@/components/Organisms/ListingImageGalleryModal/ListingImageGalleryModal';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { type RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';
import { uiLogInfo } from '@/core/logger';

import { RealtyMapAddressSearchModal } from './components/RealtyMapAddressSearchModal/RealtyMapAddressSearchModal';
import {
  RealtyMapCanvas,
  type RealtyMapCanvasHandle,
  type RealtyMapCanvasProps,
} from './components/RealtyMapCanvas/RealtyMapCanvas';
import { RealtyMapControls } from './components/RealtyMapControls/RealtyMapControls';
import { RealtyMapCrashBoundary } from './components/RealtyMapCrashBoundary/RealtyMapCrashBoundary';

type Props = {
  controller: RealtyMapController;
  CanvasComponent?: React.ComponentType<RealtyMapCanvasProps>;
  canvasRef?: React.RefObject<RealtyMapCanvasHandle | null>;
  initialRegion?: Region;
};

export const RealtyMapScreen = memo(function RealtyMapScreen({
  controller,
  CanvasComponent = RealtyMapCanvas,
  canvasRef,
  initialRegion,
}: Props) {
  const insets = useSafeAreaInsets();
  const [isImagesExpanded, setIsImagesExpanded] = React.useState(false);
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isGalleryVisible, setIsGalleryVisible] = React.useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = React.useState(0);
  const [isFavorite, setIsFavorite] = React.useState(false);
  const selectedCard = controller.selectedCard;

  const selectedPointAny = controller.selectedPoint as (Record<string, unknown> & { isFavorite?: boolean }) | null;
  const safeImageUris = useMemo(() => {
    if (selectedCard?.images?.length) {
      return selectedCard.images
        .map((image) => String(image.uri ?? '').trim())
        .filter((uri) => uri.length > 0)
        .slice(0, 10);
    }
    const fromImageUris = Array.isArray(selectedPointAny?.imageUris) ? selectedPointAny.imageUris : [];
    if (fromImageUris.length > 0) {
      return fromImageUris.map((uri) => String(uri ?? '').trim()).filter((uri) => uri.length > 0).slice(0, 10);
    }
    const fromImages = Array.isArray(selectedPointAny?.images) ? selectedPointAny.images : [];
    return fromImages
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          const row = item as Record<string, unknown>;
          return String(row.uri ?? row.url ?? '').trim();
        }
        return '';
      })
      .filter((uri) => uri.length > 0)
      .slice(0, 10);
  }, [selectedCard?.images, selectedPointAny]);
  const safePriceLabel = useMemo(() => {
    const cardPrice = String(selectedCard?.priceText ?? '').trim();
    if (cardPrice.length > 0) return cardPrice;
    const label = String(controller.selectedPoint?.priceLabel ?? '').trim();
    if (label.length > 0) return label;
    if (typeof controller.selectedPoint?.price === 'number' && Number.isFinite(controller.selectedPoint.price)) {
      return String(controller.selectedPoint.price);
    }
    return 'Цена уточняется';
  }, [controller.selectedPoint?.price, controller.selectedPoint?.priceLabel, selectedCard?.priceText]);
  const safeTitle = String(selectedCard?.title ?? controller.selectedPoint?.title ?? '').trim();
  const safeAddress = useMemo(() => {
    const parts = [selectedCard?.locationTitle, selectedCard?.locationSubtitle]
      .map((row) => String(row ?? '').trim())
      .filter((row) => row.length > 0);
    if (parts.length > 0) {
      return parts.join(', ');
    }
    return String(selectedPointAny?.address ?? '').trim() || 'Адрес не указан';
  }, [selectedCard?.locationSubtitle, selectedCard?.locationTitle, selectedPointAny?.address]);
  const safeCharacteristics = useMemo(() => {
    if (selectedCard?.characteristics?.length) {
      return selectedCard.characteristics
        .map((item) => String(item.value ?? '').trim())
        .filter((value) => value.length > 0)
        .slice(0, 3)
        .join(' · ');
    }
    return String(selectedPointAny?.characteristicsLine ?? '').trim();
  }, [selectedCard?.characteristics, selectedPointAny?.characteristicsLine]);
  const safeUrgentLabel = useMemo(() => {
    const urgentFromCard =
      selectedCard?.statusTags?.find((tag) => /сроч/i.test(String(tag ?? ''))) ??
      selectedCard?.statusTags?.[0] ??
      '';
    if (String(urgentFromCard).trim().length > 0) {
      return String(urgentFromCard).trim();
    }
    return String(selectedPointAny?.urgentLabel ?? '').trim();
  }, [selectedCard?.statusTags, selectedPointAny?.urgentLabel]);
  const hasCardData =
    safeImageUris.length > 0 || safeTitle.length > 0 || safeAddress.length > 0 || safePriceLabel.length > 0;
  const favoriteA11yLabel = isFavorite ? 'Удалить из избранного' : 'Добавить в избранное';
  const favoriteTestID = `realty-map-favorite-${controller.selectedListingId ?? 'unknown'}`;

  React.useEffect(() => {
    setIsFavorite(Boolean(selectedCard?.isFavorite ?? controller.selectedPoint?.isFavorite));
    setIsImagesExpanded(false);
    setActiveImageIndex(0);
    setIsGalleryVisible(false);
    setGalleryStartIndex(0);
  }, [controller.selectedListingId, controller.selectedPoint?.isFavorite, selectedCard?.isFavorite]);

  const onPressCard = React.useCallback(() => {
    if (safeImageUris.length === 0) return;
    const startIndex = Math.max(0, Math.min(activeImageIndex, safeImageUris.length - 1));
    setGalleryStartIndex(startIndex);
    setIsGalleryVisible(true);
  }, [activeImageIndex, safeImageUris]);

  const onToggleFavorite = React.useCallback(() => {
    const listingId = String(controller.selectedListingId ?? '').trim();
    if (!listingId) {
      return;
    }
    const nextValue = !isFavorite;
    setIsFavorite(nextValue);
    uiLogInfo('realty_map.favorite.toggle', {
      listingId: controller.selectedListingId,
      nextValue,
    });
    void Promise.resolve(controller.onToggleFavorite?.(listingId, nextValue)).then((ok) => {
      if (ok === false) {
        setIsFavorite(!nextValue);
      }
    });
  }, [controller, isFavorite]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          flex: 1,
          backgroundColor: colorsConstants.mainColor.background,
        },
        map: {
          flex: 1,
        },
        loading: {
          ...StyleSheet.absoluteFillObject,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [],
  );

  return (
    <View style={styles.root}>
      <RealtyMapCrashBoundary>
        {CanvasComponent === RealtyMapCanvas ? (
          <RealtyMapCanvas
            ref={canvasRef}
            testID='realty-map-canvas'
            style={styles.map}
            initialRegion={initialRegion}
            onMapReady={controller.onMapReady}
            onMapPress={controller.onMapPress}
            onRegionChangeComplete={controller.onRegionChangeComplete}
            markers={controller.markerDataset}
            activeListingId={controller.selectedListingId}
            onActiveListingChange={controller.onActiveListingChange}
          />
        ) : (
          <CanvasComponent
            testID='realty-map-canvas'
            style={styles.map}
            initialRegion={initialRegion}
            onMapReady={controller.onMapReady}
            onMapPress={controller.onMapPress}
            onRegionChangeComplete={controller.onRegionChangeComplete}
            markers={controller.markerDataset}
            activeListingId={controller.selectedListingId}
            onActiveListingChange={controller.onActiveListingChange}
          />
        )}
      </RealtyMapCrashBoundary>
      <RealtyMapControls
        onMyLocationPress={controller.onMyLocationPress ?? (() => undefined)}
        onZoomIn={controller.onZoomInPress ?? (() => undefined)}
        onZoomOut={controller.onZoomOutPress ?? (() => undefined)}
        onOpenAddressSearch={controller.onOpenAddressSearch ?? (() => undefined)}
      />
      <RealtyMapAddressSearchModal
        visible={Boolean(controller.isAddressSearchVisible)}
        onClose={controller.onCloseAddressSearch ?? (() => undefined)}
        onSelectAddress={(address) => controller.onSelectAddress?.(address)}
      />
      {!controller.mapReady ? (
        <View testID='realty-map-loading' style={styles.loading}>
          <Typography weight='medium'>
            <Trans>Загрузка карты...</Trans>
          </Typography>
        </View>
      ) : null}
      {controller.selectedListingId ? (
        <View testID='realty-map-point-card'>
          <DetailsMapCardOverlayState
            streamMode={false}
            hasData={hasCardData}
            isInitLoading={Boolean(controller.isPointLoading)}
            isCardLoading={Boolean(controller.isPointLoading)}
            streamMarkersCount={controller.markerDataset.length}
            streamError={null}
            cardErrorMessage={undefined}
            onRetryCard={() => undefined}
          >
            <DetailsMapListingCard
              safeImageUris={safeImageUris}
              isImagesExpanded={isImagesExpanded}
              activeImageIndex={activeImageIndex}
              safeUrgentLabel={safeUrgentLabel}
              favoriteA11yLabel={favoriteA11yLabel}
              favoriteTestID={favoriteTestID}
              isFavorite={isFavorite}
              safePriceLabel={safePriceLabel}
              safeTitle={safeTitle}
              safeCharacteristics={safeCharacteristics}
              safeAddress={safeAddress}
              bottomInset={insets.bottom}
              onPressCard={onPressCard}
              onExpandImages={() => {
                setIsImagesExpanded(true);
              }}
              onToggleFavorite={onToggleFavorite}
              onPressCall={() => undefined}
              onPressChat={() => undefined}
              onActiveImageIndexChange={setActiveImageIndex}
            />
          </DetailsMapCardOverlayState>
          <ListingImageGalleryModal
            visible={isGalleryVisible}
            imageUris={safeImageUris}
            initialIndex={galleryStartIndex}
            onRequestClose={() => setIsGalleryVisible(false)}
          />
        </View>
      ) : null}
    </View>
  );
});
