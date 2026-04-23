import { useLingui } from '@lingui/react';
import { memo, useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';

import { colors as colorsConstants } from '@/constants/Colors';
import { withRuntimeSafeBlock } from '@/core/runtime';
import { vs } from '@/utils/scale';
import type { ListingDetailsContentProps } from './ListingDetailsContent.types';
import {
  ListingDetailsAskSection,
  ListingDetailsCharacteristicsSection,
  ListingDetailsDescriptionSection,
  ListingDetailsHeroSection,
  ListingDetailsLocationSection,
  ListingDetailsMainSection,
  ListingDetailsSellerSection,
  ListingDetailsSimilarSection,
} from './components';

type ListingDetailsSectionKey =
  | 'hero'
  | 'main'
  | 'location'
  | 'description'
  | 'characteristics'
  | 'seller'
  | 'ask'
  | 'similar';

const listStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionListContent: {
    gap: vs(6),
    paddingBottom: vs(24),
    backgroundColor: colorsConstants.mainColor.background,
  },
  renderSectionFooter: { height: vs(120) },
})

const ListingDetailsContentBase = memo(function ListingDetailsContent({
  mode = 'details',
  listingDetailsUiCopy: u,
  statusTags,
  title,
  priceText,
  locationAddressLine,
  hasListingCoordinates,
  onPressCall,
  onPressChat,
  showChatAction = true,
  onPressOpenMap,
  onPressEditLocation,
  description,
  isDescriptionExpanded,
  onToggleDescription,
  onPressDescriptionImage,
  onPressHeroImage,
  onPressEditDescription,
  characteristics,
  isAllCharacteristicsExpanded,
  onPressAllCharacteristics,
  onPressEditCharacteristics,
  seller,
  onPressSeller,
  onPressSellerReviews,
  onPressEditSeller,
  questionTitle,
  existingChatSectionTitle,
  openExistingChatLabel,
  existingChatPreview,
  onPressOpenExistingChat,
  quickQuestions,
  onSubmitQuestion,
  showAskSection = true,
  listingMetaLine,
  onPressLeaveReview,
  askReadOnlyHint,
  similarTitle,
  similarItems,
  onPressSimilarItem,
  onToggleSimilarFavorite,
  similarFavoriteAddA11yLabel,
  similarFavoriteRemoveA11yLabel,
  canLoadMoreSimilar,
  isLoadingMoreSimilar,
  onLoadMoreSimilar,
  similarReadOnly,
  images,
  sellerPhone,
  onActiveImageChange,
  activeImageIndex,
  footerComponent,
}: ListingDetailsContentProps) {
  const { i18n } = useLingui();

  const sections: Array<{ key: ListingDetailsSectionKey; data: [ListingDetailsSectionKey] }> = [
    { key: 'hero', data: ['hero'] },
    { key: 'main', data: ['main'] },
    { key: 'location', data: ['location'] },
    { key: 'description', data: ['description'] },
    { key: 'characteristics', data: ['characteristics'] },
    { key: 'seller', data: ['seller'] },
    ...(showAskSection ? ([{ key: 'ask', data: ['ask'] }] as const) : []),
    { key: 'similar', data: ['similar'] },
  ];

  const renderSectionItem = useMemo(() => {
    return (sectionKey: ListingDetailsSectionKey) => {
      if (mode === 'previewEdit') {
        switch (sectionKey) {
          case 'ask':
            return <View />;
          case 'similar':
            return <View style={listStyles.renderSectionFooter} />;
          default:
            break;
        }
      }

      switch (sectionKey) {
        case 'hero':
          return (
            <ListingDetailsHeroSection
              noMediaLabel={u.heroNoMedia}
              images={images}
              activeImageIndex={activeImageIndex}
              onActiveImageChange={onActiveImageChange}
              onPressHeroImage={onPressHeroImage}
              heroImageOpenPreviewA11yLabel={u.descriptionImageOpenPreviewA11yLabel}
            />
          );
        case 'main':
          return (
            <ListingDetailsMainSection
              callLabel={u.mainCallLabel}
              chatLabel={u.mainChatLabel}
              statusTags={statusTags}
              sellerPhone={sellerPhone}
              title={title}
              priceText={priceText}
              onPressCall={onPressCall}
              onPressChat={onPressChat}
              showChatAction={showChatAction}
            />
          );
        case 'location':
          return (
            <ListingDetailsLocationSection
              sectionTitle={u.locationSectionTitle}
              addressPlaceholder={u.locationAddressPlaceholder}
              hintNoAddressButCoords={u.locationHintNoAddressButCoords}
              hintDefault={u.locationHintDefault}
              openMapLabel={u.locationOpenMap}
              mapUnavailableLabel={u.locationMapUnavailable}
              addressLine={locationAddressLine}
              hasCoordinates={hasListingCoordinates}
              onPressOpenMap={onPressOpenMap}
              headerAction={
                mode === 'previewEdit' && onPressEditLocation
                  ? { label: u.editSectionLabel, onPress: onPressEditLocation, testID: 'listing-preview-edit-location' }
                  : undefined
              }
              hideOpenMapLink={mode === 'previewEdit' || !hasListingCoordinates}
            />
          );
        case 'description':
          return (
            <ListingDetailsDescriptionSection
              sectionTitle={u.descriptionSectionTitle}
              emptyDescription={u.descriptionEmpty}
              expandLabel={u.descriptionExpand}
              collapseLabel={u.descriptionCollapse}
              description={description}
              isDescriptionExpanded={isDescriptionExpanded}
              onToggleDescription={onToggleDescription}
              onPressDescriptionImage={onPressDescriptionImage}
              descriptionImageOpenPreviewA11yLabel={u.descriptionImageOpenPreviewA11yLabel}
              headerAction={
                mode === 'previewEdit' && onPressEditDescription
                  ? { label: u.editSectionLabel, onPress: onPressEditDescription, testID: 'listing-preview-edit-description' }
                  : undefined
              }
            />
          );
        case 'characteristics':
          return (
            <ListingDetailsCharacteristicsSection
              sectionTitle={u.characteristicsSectionTitle}
              showAllLabel={u.characteristicsShowAll}
              collapseLabel={u.characteristicsCollapse}
              characteristics={characteristics}
              isExpanded={isAllCharacteristicsExpanded}
              onPressAllCharacteristics={onPressAllCharacteristics}
              headerAction={
                mode === 'previewEdit' && onPressEditCharacteristics
                  ? {
                    label: u.editSectionLabel,
                    onPress: onPressEditCharacteristics,
                    testID: 'listing-preview-edit-characteristics',
                  }
                  : undefined
              }
            />
          );
        case 'seller':
          return (
            <ListingDetailsSellerSection
              sectionTitle={u.sellerSectionTitle}
              ratingMissing={u.sellerRatingMissing}
              reviewsDefault={u.sellerReviewsDefault}
              lastSeenMissing={u.sellerLastSeenMissing}
              replyMissing={u.sellerReplyMissing}
              seller={seller}

              onPressSeller={onPressSeller}
              onPressReviews={onPressSellerReviews}
              headerAction={
                mode === 'previewEdit' && onPressEditSeller
                  ? { label: u.editSectionLabel, onPress: onPressEditSeller, testID: 'listing-preview-edit-seller' }
                  : undefined
              }
              reviewsDisabled={mode === 'previewEdit'}
            />
          );
        case 'ask':
          return (
            <ListingDetailsAskSection
              questionTitle={questionTitle}
              existingChatSectionTitle={existingChatSectionTitle}
              openExistingChatLabel={openExistingChatLabel}
              existingChatPreview={existingChatPreview}
              onPressOpenExistingChat={onPressOpenExistingChat}
              askChatPreviewLabels={{
                youShortLabel: u.askChatYouShortLabel,
                sellerShortLabel: u.askChatSellerShortLabel,
                buyerShortLabel: u.askChatBuyerShortLabel,
                outgoingReadStatus: u.askChatOutgoingReadStatus,
                outgoingSentStatus: u.askChatOutgoingSentStatus,
                incomingUnreadStatus: u.askChatIncomingUnreadStatus,
                incomingReadStatus: u.askChatIncomingReadStatus,
              }}
              inputPlaceholder={u.askInputPlaceholder}
              existingChatEmptyPreview={u.askExistingChatEmptyPreview}
              leaveReviewLabel={u.askLeaveReviewLabel}
              quickQuestions={quickQuestions}
              onSubmitQuestion={onSubmitQuestion}
              listingMetaLine={listingMetaLine}
              onPressLeaveReview={onPressLeaveReview}
              mode={mode === 'previewEdit' ? 'readOnly' : 'interactive'}
              readOnlyHint={mode === 'previewEdit' ? askReadOnlyHint : undefined}
            />
          );
        case 'similar':
        default:
          return (
            <ListingDetailsSimilarSection
              similarTitle={similarTitle}
              emptyMessage={u.similarEmptyMessage}
              loadMoreLabel={u.similarLoadMoreLabel}
              similarItems={similarItems}
              onPressSimilarItem={onPressSimilarItem}
              onToggleSimilarFavorite={onToggleSimilarFavorite}
              similarFavoriteAddA11yLabel={similarFavoriteAddA11yLabel}
              similarFavoriteRemoveA11yLabel={similarFavoriteRemoveA11yLabel}
              canLoadMore={canLoadMoreSimilar}
              isLoadingMore={isLoadingMoreSimilar}
              onLoadMore={onLoadMoreSimilar}
              readOnly={mode === 'previewEdit' ? true : similarReadOnly}
            />
          );
      }
    };
  }, [
    i18n.locale,
    activeImageIndex,
    sellerPhone,
    askReadOnlyHint,
    characteristics,
    description,
    existingChatPreview,
    existingChatSectionTitle,
    hasListingCoordinates,
    images,
    isAllCharacteristicsExpanded,
    isDescriptionExpanded,
    listStyles.renderSectionFooter,
    listingMetaLine,
    locationAddressLine,
    mode,
    onActiveImageChange,
    onPressAllCharacteristics,
    onPressCall,
    onPressChat,
    showChatAction,
    onPressDescriptionImage,
    onPressHeroImage,
    onPressEditCharacteristics,
    onPressEditDescription,
    onPressEditLocation,
    onPressEditSeller,
    onPressLeaveReview,
    onPressOpenExistingChat,
    onPressOpenMap,
    onPressSeller,
    onPressSellerReviews,
    onPressSimilarItem,
    onToggleSimilarFavorite,
    similarFavoriteAddA11yLabel,
    similarFavoriteRemoveA11yLabel,
    canLoadMoreSimilar,
    isLoadingMoreSimilar,
    onLoadMoreSimilar,
    onSubmitQuestion,
    showAskSection,
    onToggleDescription,
    openExistingChatLabel,
    priceText,
    questionTitle,
    quickQuestions,
    seller,
    similarItems,
    similarReadOnly,
    similarTitle,
    statusTags,
    title,
    u,
  ]);

  return (
    <SectionList
      style={listStyles.container}
      sections={sections}
      bounces={false}
      extraData={i18n.locale}
      keyExtractor={(item) => item}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps='handled'
      // renderSectionFooter={() => <View style={listStyles.renderSectionFooter} />}
      keyboardDismissMode='on-drag'
      contentContainerStyle={listStyles.sectionListContent}
      renderSectionHeader={() => null}
      renderItem={({ section }) => renderSectionItem(section.key)}
      ListFooterComponent={footerComponent ?? null}
    />
  );
});

export const ListingDetailsContent = withRuntimeSafeBlock(ListingDetailsContentBase, {
  blockName: 'ListingDetailsContent',
});
