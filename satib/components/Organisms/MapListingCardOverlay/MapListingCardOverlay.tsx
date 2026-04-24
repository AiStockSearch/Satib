import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';

import type { AdDetailsResponseDto, MapPoint } from '@/api/ads/ads.types';
import { uiLogInfo } from '@/core/logger';
import { DetailsMapCardOverlayState } from '@/components/Organisms/DetailsMapCardOverlayState/DetailsMapCardOverlayState';
import { DetailsMapListingCard } from '@/components/Organisms/DetailsMapListingCard/DetailsMapListingCard';
import { ListingImageGalleryModal } from '@/components/Organisms/ListingImageGalleryModal/ListingImageGalleryModal';

type MapListingCardOverlayProps = {
  selectedListingId: string | null;
  selectedCard: AdDetailsResponseDto | null | undefined;
  selectedPoint: MapPoint | null | undefined;
  markerCount: number;
  isPointLoading: boolean;
  bottomInset: number;
  onToggleFavorite?: (listingId: string, nextIsFavorite: boolean) => Promise<boolean> | boolean;
};

export const MapListingCardOverlay = memo(function MapListingCardOverlay({
  selectedListingId,
  selectedCard,
  selectedPoint,
  markerCount,
  isPointLoading,
  bottomInset,
  onToggleFavorite,
}: MapListingCardOverlayProps) {
  const [isImagesExpanded, setIsImagesExpanded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isGalleryVisible, setIsGalleryVisible] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const selectedPointAny = selectedPoint as (Record<string, unknown> & { isFavorite?: boolean }) | null;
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
    const label = String(selectedPoint?.priceLabel ?? '').trim();
    if (label.length > 0) return label;
    if (typeof selectedPoint?.price === 'number' && Number.isFinite(selectedPoint.price)) {
      return String(selectedPoint.price);
    }
    return 'Цена уточняется';
  }, [selectedCard?.priceText, selectedPoint?.price, selectedPoint?.priceLabel]);

  const safeTitle = String(selectedCard?.title ?? selectedPoint?.title ?? '').trim();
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
  const favoriteTestID = `realty-map-favorite-${selectedListingId ?? 'unknown'}`;

  useEffect(() => {
    setIsFavorite(Boolean(selectedCard?.isFavorite ?? selectedPoint?.isFavorite));
    setIsImagesExpanded(false);
    setActiveImageIndex(0);
    setIsGalleryVisible(false);
    setGalleryStartIndex(0);
  }, [selectedCard?.isFavorite, selectedListingId, selectedPoint?.isFavorite]);

  const onPressCard = useCallback(() => {
    if (safeImageUris.length === 0) return;
    const startIndex = Math.max(0, Math.min(activeImageIndex, safeImageUris.length - 1));
    setGalleryStartIndex(startIndex);
    setIsGalleryVisible(true);
  }, [activeImageIndex, safeImageUris]);

  const onFavoritePress = useCallback(() => {
    const listingId = String(selectedListingId ?? '').trim();
    if (!listingId) {
      return;
    }
    const nextValue = !isFavorite;
    setIsFavorite(nextValue);
    uiLogInfo('realty_map.favorite.toggle', {
      listingId: selectedListingId,
      nextValue,
    });
    void Promise.resolve(onToggleFavorite?.(listingId, nextValue)).then((ok) => {
      if (ok === false) {
        setIsFavorite(!nextValue);
      }
    });
  }, [isFavorite, onToggleFavorite, selectedListingId]);

  if (!selectedListingId) {
    return null;
  }

  return (
    <View testID='realty-map-point-card'>
      <DetailsMapCardOverlayState
        streamMode={false}
        hasData={hasCardData}
        isInitLoading={Boolean(isPointLoading)}
        isCardLoading={Boolean(isPointLoading)}
        streamMarkersCount={markerCount}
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
          bottomInset={bottomInset}
          onPressCard={onPressCard}
          onExpandImages={() => {
            setIsImagesExpanded(true);
          }}
          onToggleFavorite={onFavoritePress}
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
  );
});
