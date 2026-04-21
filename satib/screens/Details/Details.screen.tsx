import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { colors as colorsConstants } from '@/constants/Colors';
import { ListingDetailsContent } from '@/components/Organisms/ListingDetailsContent';
import { ListingImagePreviewModal } from '@/components/Organisms/ListingImagePreviewModal';
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { ScreenOverlayState } from '@/components/Organisms/ScreenOverlayState';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader, type AppHeaderAction } from '@/wrapper/AppHeader';

import type { DetailsViewProps } from './Details.types';

export const DetailsView = memo(function DetailsView({
  hideGuestRestrictedActions = false,
  isFavorite,
  vm,
  listingChrome,
  sellerPhone,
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
  onToggleSimilarFavorite,
  onSubmitQuestion,
  onActiveImageChange,
  existingChatPreview,
  onPressOpenExistingChat,
}: DetailsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colorsConstants.mainColor.background },
        body: { flex: 1, position: 'relative' },
      }),
    [theme.colors.listingDetailsSurface]
  );

  const headerRightActions = useMemo<AppHeaderAction[]>(
    () => [
      {
        key: 'share',
        accessibilityLabel: listingChrome.shareAccessibilityLabel,
        icon: { ios: 'square.and.arrow.up', android: 'share', web: 'share' } as const,
        onPress: onPressShare,
        testID: 'details-share-button',
      },
      {
        key: 'favorite',
        accessibilityLabel: isFavorite
          ? listingChrome.removeFavoriteAccessibilityLabel
          : listingChrome.addFavoriteAccessibilityLabel,
        icon: isFavorite
          ? ({ ios: 'heart.fill', android: 'favorite', web: 'favorite' } as const)
          : ({ ios: 'heart', android: 'favorite_border', web: 'favorite_border' } as const),
        onPress: onPressFavorite,
        testID: 'details-favorite-button',
        iconTint: isFavorite ? theme.colors.favoriteHeartLiked : theme.colors.favoriteHeartHeaderOutline,
      },
    ],
    [
      isFavorite,
      listingChrome.addFavoriteAccessibilityLabel,
      listingChrome.removeFavoriteAccessibilityLabel,
      listingChrome.shareAccessibilityLabel,
      onPressFavorite,
      onPressShare,
      theme.colors.favoriteHeartHeaderOutline,
      theme.colors.favoriteHeartLiked,
    ]
  );

  return (
    <>
        <AppHeader
          title=''
          canGoBack
          onPressBack={onPressBack}
          backgroundColor={colorsConstants.mainColor.background}
          actionGlyphTint={colorsConstants.mainColor.text}
          rightActions={headerRightActions}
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
              sellerPhone={sellerPhone}
              priceText={vm.priceText}
              locationAddressLine={locationAddressLine}
              hasListingCoordinates={hasListingCoordinates}
              onPressCall={onPressCall}
              onPressChat={onPressChat}
              showChatAction={!hideGuestRestrictedActions}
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
              showAskSection={!hideGuestRestrictedActions}
              listingMetaLine={listingMetaLine}
              onPressLeaveReview={onPressLeaveReview}
              similarTitle={listingChrome.similarTitle}
              similarItems={vm.similarItems}
              onPressSimilarItem={onPressSimilarItem}
              onToggleSimilarFavorite={onToggleSimilarFavorite}
              similarFavoriteAddA11yLabel={listingChrome.addFavoriteAccessibilityLabel}
              similarFavoriteRemoveA11yLabel={listingChrome.removeFavoriteAccessibilityLabel}
              images={vm.images}
              onActiveImageChange={onActiveImageChange}
              activeImageIndex={activeImageIndex}
              footerComponent={<LegalFooter />}
            />
          </ScreenOverlayState>
        </View>
      <ListingImagePreviewModal
        imageUri={descriptionImagePreviewUri}
        onRequestClose={onCloseDescriptionImagePreview}
        closeLabel={listingDetailsUiCopy.descriptionImagePreviewCloseLabel}
      />
    </>
  );
});
