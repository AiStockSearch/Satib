import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ListingDetailsContent } from '@/components/Organisms/ListingDetailsContent';
import { ListingImagePreviewModal } from '@/components/Organisms/ListingImagePreviewModal';
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { ScreenOverlayState } from '@/components/Organisms/ScreenOverlayState';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';

import type { DetailsViewProps } from './Details.types';

export const DetailsView = memo(function DetailsView({
  isFavorite,
  vm,
  listingChrome,
  listingDetailsUiCopy,
  listingMetaLine,
  detailsOverlayMode,
  detailsOverlayCopy,
  onDetailsOverlayRetry,
  locationAddressLine,
  hasListingCoordinates,
  activeImageIndex,
  isDescriptionExpanded,
  isAllCharacteristicsExpanded,
  onPressBack,
  onPressShare,
  onPressFavorite,
  onPressCall,
  onPressChat,
  onPressOpenMap,
  onPressSeller,
  onPressSellerReviews,
  onToggleDescription,
  descriptionImagePreviewUri,
  onCloseDescriptionImagePreview,
  onPressDescriptionImage,
  onPressAllCharacteristics,
  onPressLeaveReview,
  onPressSimilarItem,
  onSubmitQuestion,
  onActiveImageChange,
  existingChatPreview,
  onPressOpenExistingChat,
}: DetailsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: theme.colors.listingDetailsSurface },
        body: { flex: 1, position: 'relative' },
      }),
    [theme.colors.listingDetailsSurface]
  );

  return (
    <>
      <View style={styles.screen}>
        <AppHeader
          variant='light'
          title={vm.title}
          canGoBack
          onPressBack={onPressBack}
          backgroundColor={theme.colors.listingDetailsSurface}
          rightActions={[
            {
              key: 'share',
              accessibilityLabel: listingChrome.shareAccessibilityLabel,
              icon: 'square.and.arrow.up',
              onPress: onPressShare,
              testID: 'details-share-button',
            },
            {
              key: 'favorite',
              accessibilityLabel: isFavorite
                ? listingChrome.removeFavoriteAccessibilityLabel
                : listingChrome.addFavoriteAccessibilityLabel,
              icon: isFavorite ? 'heart.fill' : 'heart',
              onPress: onPressFavorite,
              testID: 'details-favorite-button',
            },
          ]}
        />
        <View style={styles.body}>
          <ScreenOverlayState
            mode={detailsOverlayMode}
            copy={detailsOverlayCopy}
            onRetry={onDetailsOverlayRetry}
          >
            <ListingDetailsContent
              listingDetailsUiCopy={listingDetailsUiCopy}
              statusTags={vm.statusTags}
              title={vm.title}
              priceText={vm.priceText}
              locationAddressLine={locationAddressLine}
              hasListingCoordinates={hasListingCoordinates}
              onPressCall={onPressCall}
              onPressChat={onPressChat}
              onPressOpenMap={onPressOpenMap}
              description={vm.description}
              isDescriptionExpanded={isDescriptionExpanded}
              onToggleDescription={onToggleDescription}
              onPressDescriptionImage={onPressDescriptionImage}
              characteristics={vm.characteristics}
              isAllCharacteristicsExpanded={isAllCharacteristicsExpanded}
              onPressAllCharacteristics={onPressAllCharacteristics}
              seller={vm.seller}
              onPressSeller={onPressSeller}
              onPressSellerReviews={onPressSellerReviews}
              questionTitle={listingChrome.questionTitle}
              existingChatSectionTitle={listingChrome.existingChatSectionTitle}
              openExistingChatLabel={listingChrome.openExistingChatLabel}
              existingChatPreview={existingChatPreview}
              onPressOpenExistingChat={onPressOpenExistingChat}
              quickQuestions={vm.quickQuestions}
              onSubmitQuestion={onSubmitQuestion}
              listingMetaLine={listingMetaLine}
              onPressLeaveReview={onPressLeaveReview}
              similarTitle={listingChrome.similarTitle}
              similarItems={vm.similarItems}
              onPressSimilarItem={onPressSimilarItem}
              images={vm.images}
              onActiveImageChange={onActiveImageChange}
              activeImageIndex={activeImageIndex}
              footerComponent={<LegalFooter />}
            />
          </ScreenOverlayState>
        </View>
      </View>
      <ListingImagePreviewModal
        imageUri={descriptionImagePreviewUri}
        onRequestClose={onCloseDescriptionImagePreview}
        closeLabel={listingDetailsUiCopy.descriptionImagePreviewCloseLabel}
      />
    </>
  );
});
