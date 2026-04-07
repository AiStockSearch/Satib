import React, { memo, useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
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

export const ListingDetailsContent = memo(function ListingDetailsContent({
  mode = 'details',
  listingDetailsUiCopy: u,
  statusTags,
  title,
  priceText,
  locationAddressLine,
  hasListingCoordinates,
  onPressCall,
  onPressChat,
  onPressOpenMap,
  onPressEditLocation,
  description,
  isDescriptionExpanded,
  onToggleDescription,
  onPressDescriptionImage,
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
  listingMetaLine,
  onPressLeaveReview,
  askReadOnlyHint,
  similarTitle,
  similarItems,
  onPressSimilarItem,
  similarReadOnly,
  images,
  onActiveImageChange,
  activeImageIndex,
  footerComponent,
}: ListingDetailsContentProps) {
  const theme = useTheme<AppRestyleTheme>();
  const listStyles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
        },
        sectionListContent: {
          gap: vs(1),
          paddingBottom: vs(24),
        },
        renderSectionFooter: { height: vs(120) },
      }),
    [theme]
  );

  const sections: Array<{ key: string; data: [string] }> = [
    { key: 'hero', data: ['hero'] },
    { key: 'main', data: ['main'] },
    { key: 'location', data: ['location'] },
    { key: 'description', data: ['description'] },
    { key: 'characteristics', data: ['characteristics'] },
    { key: 'seller', data: ['seller'] },
    { key: 'ask', data: ['ask'] },
    { key: 'similar', data: ['similar'] },
  ]

  return (
    <SectionList
      style={listStyles.container}
      sections={sections}
      keyExtractor={(item) => item}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps='handled'
      // renderSectionFooter={() => <View style={listStyles.renderSectionFooter} />}
      keyboardDismissMode='on-drag'
      contentContainerStyle={listStyles.sectionListContent}
      renderSectionHeader={() => null}
      renderItem={({ section }) => {
        if(mode == 'previewEdit'&& section.key == 'ask') {
          return <View  />;
        }
        if(mode == 'previewEdit'&& section.key == 'similar') {
          return <View style={listStyles.renderSectionFooter}  />;
        }
        if (section.key === 'hero') {
          return (
            <ListingDetailsHeroSection
              noMediaLabel={u.heroNoMedia}
              images={images}
              activeImageIndex={activeImageIndex}
              onActiveImageChange={onActiveImageChange}
              onPressHeroImage={onPressDescriptionImage}
              heroImageOpenPreviewA11yLabel={u.descriptionImageOpenPreviewA11yLabel}
            />
          );
        }
        if (section.key === 'main') {
          return (
            <ListingDetailsMainSection
              callLabel={u.mainCallLabel}
              chatLabel={u.mainChatLabel}
              statusTags={statusTags}
              title={title}
              priceText={priceText}
              onPressCall={onPressCall}
              onPressChat={onPressChat}
            />
          );
        }
        if (section.key === 'location') {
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
              hideOpenMapLink={mode === 'previewEdit'}
            />
          );
        }
        if (section.key === 'description') {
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
        }
        if (section.key === 'characteristics') {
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
        }
        if (section.key === 'seller') {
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
        }
        if (section.key === 'ask') {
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
        }
        return (
          <ListingDetailsSimilarSection
            similarTitle={similarTitle}
            emptyMessage={u.similarEmptyMessage}
            similarItems={similarItems}
            onPressSimilarItem={onPressSimilarItem}
            readOnly={mode === 'previewEdit' ? true : similarReadOnly}
          />
        );
      }}
      ListFooterComponent={footerComponent ?? null}
    />
  );
});
