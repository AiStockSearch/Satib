import React, { useMemo } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { LISTING_WIZARD_STEP_COUNT, type ListingWizardStepIndex } from '@/features/listing-wizard';

import { ListingWizardStepPlaceholder } from './components/ListingWizardStepPlaceholder';
import { createCreateListingStyles } from './CreateListing.styles';
import type { CreateListingViewProps } from './CreateListing.types';

const STEP_INDICES: ListingWizardStepIndex[] = Array.from(
  { length: LISTING_WIZARD_STEP_COUNT },
  (_, i) => i as ListingWizardStepIndex,
);

export function CreateListingView({
  headerTitle,
  pageWidth,
  stepIndex,
  flatListRef,
  steps,
  onViewableItemsChanged,
  onScrollToIndexFailed,
  onPressHeaderBack,
  primaryCtaLabel,
  secondaryCtaLabel,
  showSecondaryCta,
  onPressPrimaryCta,
  onPressSecondaryCta,
}: CreateListingViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createCreateListingStyles(theme.colors), [theme.colors]);

  const getItemLayout = (_: unknown, index: number) => ({
    length: pageWidth,
    offset: pageWidth * index,
    index,
  });

  const keyExtractor = (item: ListingWizardStepIndex) => String(item);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole='button'
          accessibilityLabel='Back'
          testID='listing-wizard-header-back'
          style={styles.headerBack}
          onPress={onPressHeaderBack}
        >
          <Text style={styles.headerChevron}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle} testID='listing-wizard-header-title'>
          {headerTitle}
        </Text>
      </View>

      <FlatList
        ref={flatListRef}
        style={styles.list}
        horizontal
        pagingEnabled
        scrollEnabled
        showsHorizontalScrollIndicator={false}
        data={STEP_INDICES}
        keyExtractor={keyExtractor}
        renderItem={({ item }) => (
          <View style={[styles.page, { width: pageWidth }]} testID={`listing-wizard-page-${item}`}>
            <ListingWizardStepPlaceholder title={steps[item].title} testID={steps[item].testID} />
          </View>
        )}
        getItemLayout={pageWidth > 0 ? getItemLayout : undefined}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        onScrollToIndexFailed={onScrollToIndexFailed}
        initialScrollIndex={0}
        extraData={stepIndex}
      />

      <View style={styles.footer}>
        {showSecondaryCta ? (
          <Pressable
            accessibilityRole='button'
            testID='listing-wizard-cta-back'
            style={[styles.footerBtn, styles.footerBtnSecondary]}
            onPress={onPressSecondaryCta}
          >
            <Text style={styles.footerBtnText}>{secondaryCtaLabel}</Text>
          </Pressable>
        ) : (
          <View style={styles.footerBtn} />
        )}
        <Pressable
          accessibilityRole='button'
          testID={stepIndex >= 6 ? 'listing-wizard-cta-publish' : 'listing-wizard-cta-next'}
          style={[styles.footerBtn, styles.footerBtnPrimary]}
          onPress={onPressPrimaryCta}
        >
          <Text style={styles.footerBtnText}>{primaryCtaLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
