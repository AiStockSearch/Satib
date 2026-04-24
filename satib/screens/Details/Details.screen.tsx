import { ListingDetailsContent } from '@/components/Organisms/ListingDetailsContent';
import { ListingImageGalleryModal } from '@/components/Organisms/ListingImageGalleryModal';
import { ListingImagePreviewModal } from '@/components/Organisms/ListingImagePreviewModal';
import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import { WrapperOverlayScreenState } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { AppHeader, type AppHeaderAction } from '@/wrapper/AppHeader';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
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
  onPressHeroImage = () => undefined,
  isHeroGalleryVisible = false,
  heroGalleryStartIndex = 0,
  onCloseHeroGallery = () => undefined,
  onPressAllCharacteristics,
  onPressLeaveReview,
  onPressSimilarItem,
  onToggleSimilarFavorite,
  canLoadMoreSimilar = false,
  isLoadingMoreSimilar = false,
  onLoadMoreSimilar = () => undefined,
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
    []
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
        iconTint: isFavorite
          ? theme.colors.favoriteHeartLiked
          : theme.colors.favoriteHeartHeaderOutline,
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

  console.log('detailsOverlayMode', detailsOverlayMode);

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
        <WrapperOverlayScreenState
          mode={detailsOverlayMode}
          customStyles={{
            backgroundColor: colorsConstants.mainColor.background,
            width: '100%',
            flex:1
          }}
          title={{
            initialLoading: {
              title: detailsOverlayCopy.initialLoadingTitle,
              subtitle: detailsOverlayCopy.initialLoadingSubtitle,
            },
            error: {
              title: detailsOverlayCopy.errorTitle ?? detailsOverlayCopy.emptyTitle,
              subtitle: detailsOverlayCopy.errorSubtitle ?? detailsOverlayCopy.emptySubtitle,
            },
            empty: {
              title: detailsOverlayCopy.emptyTitle,
              subtitle: detailsOverlayCopy.emptySubtitle,
            },
          }}
          renderers={{
            error: (
              <AppStateSurface
                status='error'
                title={detailsOverlayCopy.errorTitle ?? detailsOverlayCopy.emptyTitle}
                subtitle={detailsOverlayCopy.errorSubtitle ?? detailsOverlayCopy.emptySubtitle}
                testID='screen-overlay-error'
                retryAction={
                  onDetailsOverlayRetry
                    ? {
                        label: detailsOverlayCopy.errorActionLabel ?? detailsOverlayCopy.emptyActionLabel ?? 'Обновить',
                        onPress: onDetailsOverlayRetry,
                        testID: detailsOverlayCopy.errorActionTestID ?? detailsOverlayCopy.emptyActionTestID,
                        variant: detailsOverlayCopy.errorActionVariant ?? detailsOverlayCopy.emptyActionVariant,
                      }
                    : undefined
                }
                illustration={null}
              />
            ),
            empty: (
              <AppStateSurface
                status='empty'
                title={detailsOverlayCopy.emptyTitle}
                subtitle={detailsOverlayCopy.emptySubtitle}
                testID='screen-overlay-empty'
                retryAction={
                  onDetailsOverlayRetry
                    ? {
                        label: detailsOverlayCopy.emptyActionLabel ?? 'Обновить',
                        onPress: onDetailsOverlayRetry,
                        testID: detailsOverlayCopy.emptyActionTestID,
                        variant: detailsOverlayCopy.emptyActionVariant,
                      }
                    : undefined
                }
                illustration={null}
              />
            ),
          }}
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
            onPressHeroImage={onPressHeroImage}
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
            canLoadMoreSimilar={canLoadMoreSimilar}
            isLoadingMoreSimilar={isLoadingMoreSimilar}
            onLoadMoreSimilar={onLoadMoreSimilar}
            similarFavoriteAddA11yLabel={listingChrome.addFavoriteAccessibilityLabel}
            similarFavoriteRemoveA11yLabel={listingChrome.removeFavoriteAccessibilityLabel}
            images={vm.images}
            onActiveImageChange={onActiveImageChange}
            activeImageIndex={activeImageIndex}
            footerComponent={<View style={{ height: vs(60) }} />}
          />
        </WrapperOverlayScreenState>
      </View>
      <ListingImagePreviewModal
        imageUri={descriptionImagePreviewUri}
        onRequestClose={onCloseDescriptionImagePreview}
        closeLabel={listingDetailsUiCopy.descriptionImagePreviewCloseLabel}
      />
      <ListingImageGalleryModal
        visible={isHeroGalleryVisible}
        imageUris={vm.images.map((image) => String(image.uri ?? '').trim()).filter((uri) => uri.length > 0)}
        initialIndex={heroGalleryStartIndex}
        onRequestClose={onCloseHeroGallery}
      />
    </>
  );
});
