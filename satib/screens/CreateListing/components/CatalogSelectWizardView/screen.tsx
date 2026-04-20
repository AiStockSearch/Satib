import { memo } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField/AppTextField';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';

import { CtaButton } from '@/components/Molecules/CtaButton/CtaButton';
import { Typography } from '@/components/Typography';
import type { createListingWizardStep0Styles } from './styles';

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
  };
  navigationHome: () => void;

  styles: ReturnType<typeof createListingWizardStep0Styles>;
};

/** Кастомное сравнение: `copy` и колбэки часто меняют ссылку при тех же строках/поведении. */
function areCatalogSelectWizardViewPropsEqual(
  prev: CatalogSelectWizardViewProps,
  next: CatalogSelectWizardViewProps,
): boolean {
  if (prev.title !== next.title) return false;
  if (prev.onChangeTitle !== next.onChangeTitle) return false;
  if (prev.categoryPrimaryValue !== next.categoryPrimaryValue) return false;
  if (prev.subcategoryValue !== next.subcategoryValue) return false;
  if (prev.subcategoryDisabled !== next.subcategoryDisabled) return false;
  if (prev.showRefineRow !== next.showRefineRow) return false;
  if (prev.refineValue !== next.refineValue) return false;
  if (prev.treeLoading !== next.treeLoading) return false;
  if (prev.hasTreeRoot !== next.hasTreeRoot) return false;
  if (prev.treeError !== next.treeError) return false;
  if (prev.onTreeRetry !== next.onTreeRetry) return false;
  if (prev.titleStatus !== next.titleStatus) return false;
  if (prev.titleErrorText !== next.titleErrorText) return false;
  if (prev.charCountText !== next.charCountText) return false;
  if (prev.onPressCategory !== next.onPressCategory) return false;
  if (prev.onPressSubcategory !== next.onPressSubcategory) return false;
  if (prev.onPressRefineCategory !== next.onPressRefineCategory) return false;
  if (prev.navigationHome !== next.navigationHome) return false;
  if (prev.styles !== next.styles) return false;

  const pc = prev.copy;
  const nc = next.copy;
  if (pc === nc) return true;
  return (
    pc.titleLabel === nc.titleLabel &&
    pc.titlePlaceholder === nc.titlePlaceholder &&
    pc.categoryRowLabel === nc.categoryRowLabel &&
    pc.subcategoryRowLabel === nc.subcategoryRowLabel &&
    pc.subcategoryRowPlaceholder === nc.subcategoryRowPlaceholder &&
    pc.refineCategoryRowLabel === nc.refineCategoryRowLabel &&
    pc.retryLabel === nc.retryLabel &&
    pc.goHomeLabel === nc.goHomeLabel &&
    pc.treeLoadErrorDescription === nc.treeLoadErrorDescription
  );
}

function CatalogSelectWizardViewInner(props: CatalogSelectWizardViewProps) {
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
    navigationHome,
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
            style={styles.treeErrorDescription}>
            {copy.treeLoadErrorDescription}
          </Typography>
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

export const CatalogSelectWizardView = memo(
  CatalogSelectWizardViewInner,
  areCatalogSelectWizardViewPropsEqual,
);

