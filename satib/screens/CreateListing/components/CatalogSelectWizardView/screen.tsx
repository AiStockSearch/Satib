import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField/AppTextField';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';

import type { createListingWizardStep0Styles } from './styles';
import { Typography } from '@/components/Typography';
import { CtaButton } from '@/components/Molecules/CtaButton/CtaButton';
import { useNavigation } from '@react-navigation/native';

export type CatalogSelectWizardViewProps = {
  title: string;
  onChangeTitle: (value: string) => void;

  categoryPrimaryValue: string;
  subcategoryValue: string;
  subcategoryDisabled: boolean;

  showRefineRow: boolean;
  refineValue: string;

  treeLoading: boolean;
  hasTreeRoot: boolean;
  treeError: boolean;
  onTreeRetry: () => void;

  titleStatus: 'default' | 'error';
  titleErrorText?: string;
  charCountText: string;

  onPressCategory: () => void;
  onPressSubcategory: () => void;
  onPressRefineCategory: () => void;

  copy: {
    titleLabel: string;
    titlePlaceholder: string;
    categoryRowLabel: string;
    subcategoryRowLabel: string;
    subcategoryRowPlaceholder: string;
    refineCategoryRowLabel: string;
    retryLabel: string;
    goHomeLabel: string;
    treeLoadErrorDescription: string;
    navigationHome: () => void;
  };

  styles: ReturnType<typeof createListingWizardStep0Styles>;
};

export function CatalogSelectWizardView(props: CatalogSelectWizardViewProps) {
  const {
    title,
    onChangeTitle,
    categoryPrimaryValue,
    subcategoryValue,
    subcategoryDisabled,
    showRefineRow,
    refineValue,
    treeLoading,
    hasTreeRoot,
    treeError,
    onTreeRetry,
    titleStatus,
    titleErrorText,
    charCountText,
    onPressCategory,
    onPressSubcategory,
    onPressRefineCategory,
    copy,
    styles,
    navigationHome
  } = props;

  // const navigation = useNavigation<any>();
  return (
    <View style={styles.root} testID='listing-wizard-step-0-root'>
      {treeLoading && !hasTreeRoot ? (
        <ActivityIndicator
          accessibilityLabel='loading-categories'
          testID='listing-wizard-step-0-tree-loading'
        />
      ) : null}

      <AppTextField
        label={copy.titleLabel}
        value={title}
        placeholder={copy.titlePlaceholder}
        onChangeText={onChangeTitle}
        testID='listing-wizard-step-0-title'
        inputTestID='listing-wizard-step-0-title-input'
        status={titleStatus}
        errorText={titleErrorText}
        inputProps={{ multiline: true, textAlignVertical: 'top', blurOnSubmit: true, returnKeyType: 'done' }}
        inputRowStyle={styles.titleInputRow}
        inputStyle={styles.titleInput}
      />

      <Text style={styles.charCount} testID='listing-wizard-step-0-title-count'>
        {charCountText}
      </Text>

      <View style={styles.categoryFields}>
        <FilterSelectField
          label={copy.categoryRowLabel}
          value={categoryPrimaryValue}
          testID='listing-wizard-step-0-category'
          onPress={onPressCategory}
        />
        <FilterSelectField
          label={copy.subcategoryRowLabel}
          value={subcategoryValue}
          testID='listing-wizard-step-0-subcategory'
          disabled={subcategoryDisabled}
          onPress={onPressSubcategory}
        />
        {showRefineRow ? (
          <FilterSelectField
            label={copy.refineCategoryRowLabel}
            value={refineValue || copy.subcategoryRowPlaceholder}
            testID='listing-wizard-step-0-refine-category'
            onPress={onPressRefineCategory}
          />
        ) : null}
      </View>
      {treeError ? (
        <View style={styles.retryBox}>
          <Typography 
          variant='t'
          weight='bold'
          style={styles.treeErrorDescription}>{copy.treeLoadErrorDescription}</Typography>
          <View style={styles.retryButtonWrap}>
          <CtaButton
            label={copy.retryLabel}
            onPress={onTreeRetry}
            size="s"
            flex
            variant='dangerSubtle'
            testID="listing-wizard-step-0-tree-retry"
          />
          <CtaButton
            label={copy.goHomeLabel}
            onPress={navigationHome}
            size="s"
            flex
            variant='linkPrimary'
            testID="listing-wizard-step-0-tree-go-home"
          />
          </View>
        </View>
      ) : null}
    </View>
  );
}

