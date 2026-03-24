import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ListingDetailsContent } from '@/components/Organisms/ListingDetailsContent';
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';

import type { DetailsViewProps } from './Details.types';

export const DetailsView = memo(function DetailsView({
  isFavorite,
  vm,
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
  onPressAllCharacteristics,
  onPressReport,
  onPressSimilarItem,
  onSubmitQuestion,
  onActiveImageChange,
}: DetailsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const screenStyles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: theme.colors.listingDetailsScreenCanvas },
      }),
    [theme]
  );

  return (
    <View style={screenStyles.screen}>
      <AppHeader
        variant='listing'
        title={``}
        canGoBack
        onPressBack={onPressBack}
        backgroundColor={theme.colors.listingDetailsSurface}
        rightActions={[
          {
            key: 'share',
            accessibilityLabel: 'Поделиться',
            icon: 'square.and.arrow.up',
            onPress: onPressShare,
            testID: 'details-share-button',
          },
          {
            key: 'favorite',
            accessibilityLabel: 'Добавить в избранное',
            icon: isFavorite ? 'heart.fill' : 'heart',
            onPress: onPressFavorite,
            testID: 'details-favorite-button',
          },
        ]}
      />
      <ListingDetailsContent
        statusTags={vm.statusTags}
        title={vm.title}
        priceText={vm.priceText}
        locationTitle={vm.locationTitle}
        onPressCall={onPressCall}
        onPressChat={onPressChat}
        onPressOpenMap={onPressOpenMap}
        description={vm.description}
        isDescriptionExpanded={isDescriptionExpanded}
        onToggleDescription={onToggleDescription}
        characteristics={vm.characteristics}
        isAllCharacteristicsExpanded={isAllCharacteristicsExpanded}
        onPressAllCharacteristics={onPressAllCharacteristics}
        seller={vm.seller}
        onPressSeller={onPressSeller}
        onPressSellerReviews={onPressSellerReviews}
        questionTitle='Спросите у продавца'
        quickQuestions={vm.quickQuestions}
        onSubmitQuestion={onSubmitQuestion}
        listingMeta={vm.listingMeta}
        onPressReport={onPressReport}
        similarTitle='Похожие объявления'
        similarItems={vm.similarItems}
        onPressSimilarItem={onPressSimilarItem}
        images={vm.images}
        onActiveImageChange={onActiveImageChange}
        activeImageIndex={activeImageIndex}
        footerComponent={<LegalFooter />}
      />
      {/* success modal for ask flow is owned by connected layer */}
    </View>
  );
});
