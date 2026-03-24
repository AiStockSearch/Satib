import React, { memo, useMemo } from 'react';
import { SectionList, StyleSheet } from 'react-native';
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
  statusTags,
  title,
  priceText,
  locationTitle,
  onPressCall,
  onPressChat,
  onPressOpenMap,
  description,
  isDescriptionExpanded,
  onToggleDescription,
  characteristics,
  isAllCharacteristicsExpanded,
  onPressAllCharacteristics,
  seller,
  onPressSeller,
  onPressSellerReviews,
  questionTitle,
  quickQuestions,
  onSubmitQuestion,
  listingMeta,
  onPressReport,
  similarTitle,
  similarItems,
  onPressSimilarItem,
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
          backgroundColor: theme.colors.listingDetailsSurface,
          flex: 1,
        },
        sectionListContent: {
          gap: vs(1),
          paddingBottom: vs(24),
        },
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
  ];

  return (
    <SectionList
      style={listStyles.container}
      sections={sections}
      keyExtractor={(item) => item}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={listStyles.sectionListContent}
      renderSectionHeader={() => null}
      renderItem={({ section }) => {
        if (section.key === 'hero') {
          return (
            <ListingDetailsHeroSection
              images={images}
              activeImageIndex={activeImageIndex}
              onActiveImageChange={onActiveImageChange}
            />
          );
        }
        if (section.key === 'main') {
          return (
            <ListingDetailsMainSection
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
              locationTitle={locationTitle}
              onPressOpenMap={onPressOpenMap}
            />
          );
        }
        if (section.key === 'description') {
          return (
            <ListingDetailsDescriptionSection
              description={description}
              isDescriptionExpanded={isDescriptionExpanded}
              onToggleDescription={onToggleDescription}
            />
          );
        }
        if (section.key === 'characteristics') {
          return (
            <ListingDetailsCharacteristicsSection
              characteristics={characteristics}
              isExpanded={isAllCharacteristicsExpanded}
              onPressAllCharacteristics={onPressAllCharacteristics}
            />
          );
        }
        if (section.key === 'seller') {
          return (
            <ListingDetailsSellerSection
              seller={seller}
              onPressSeller={onPressSeller}
              onPressReviews={onPressSellerReviews}
            />
          );
        }
        if (section.key === 'ask') {
          return (
            <ListingDetailsAskSection
              questionTitle={questionTitle}
              quickQuestions={quickQuestions}
              onSubmitQuestion={onSubmitQuestion}
              listingMeta={listingMeta}
              onPressReport={onPressReport}
            />
          );
        }
        return (
          <ListingDetailsSimilarSection
            similarTitle={similarTitle}
            similarItems={similarItems}
            onPressSimilarItem={onPressSimilarItem}
          />
        );
      }}
      ListFooterComponent={footerComponent ?? null}
    />
  );
});
