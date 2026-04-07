import React from 'react';
import { View } from 'react-native';

import { ListingDetailsContent } from '@/components/Organisms/ListingDetailsContent';

import type { ListingPreviewWizardViewProps } from './types';

export function ListingPreviewWizardView(props: ListingPreviewWizardViewProps & { styles: any }) {
  const { testIDPrefix = 'listing-wizard-step7', vm, listingDetailsUiCopy, chromeCopy, uiState, handlers, styles } = props;

  return (
    <View style={styles.root} testID={`${testIDPrefix}-root`}>
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID="listing-wizard-step-7-root" />

      <ListingDetailsContent
        mode="previewEdit"
        listingDetailsUiCopy={listingDetailsUiCopy}
        statusTags={[]}
        title={vm.title}
        priceText={vm.priceText}
        locationAddressLine={vm.locationAddressLine}
        hasListingCoordinates={vm.hasListingCoordinates}
        onPressCall={handlers.onPressCall}
        onPressChat={handlers.onPressChat}
        onPressOpenMap={handlers.onPressOpenMap}
        onPressEditLocation={handlers.onPressEditLocation}
        description={vm.description}
        isDescriptionExpanded={uiState.isDescriptionExpanded}
        onToggleDescription={handlers.onToggleDescription}
        onPressDescriptionImage={handlers.onPressDescriptionImage}
        onPressEditDescription={handlers.onPressEditDescription}
        characteristics={vm.characteristics}
        isAllCharacteristicsExpanded={uiState.isAllCharacteristicsExpanded}
        onPressAllCharacteristics={handlers.onPressAllCharacteristics}
        onPressEditCharacteristics={handlers.onPressEditCharacteristics}
        seller={uiState.seller}
        onPressSeller={handlers.onPressSeller}
        onPressSellerReviews={handlers.onPressSellerReviews}
        onPressEditSeller={handlers.onPressEditSeller}
        questionTitle={chromeCopy.questionTitle}
        existingChatSectionTitle={chromeCopy.existingChatSectionTitle}
        openExistingChatLabel={chromeCopy.openExistingChatLabel}
        existingChatPreview={null}
        onPressOpenExistingChat={handlers.onPressOpenExistingChat}
        quickQuestions={[]}
        onSubmitQuestion={handlers.onSubmitQuestion}
        listingMetaLine={uiState.listingMetaLine}
        onPressLeaveReview={handlers.onPressLeaveReview}
        askReadOnlyHint={chromeCopy.askReadOnlyHint}
        similarTitle={chromeCopy.similarTitle}
        similarItems={[]}
        onPressSimilarItem={handlers.onPressSimilarItem}
        similarReadOnly
        images={vm.images}
        onActiveImageChange={handlers.onActiveImageChange}
        activeImageIndex={uiState.activeImageIndex}
      />
    </View>
  );
}

