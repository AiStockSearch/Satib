import { useTheme } from '@shopify/restyle';
import React, { useCallback, useMemo } from 'react';

import type { AppRestyleTheme } from '@/theme';
import { useListingWizardCategoryPickers } from '@/components/Organisms/ListingWizardCategoryPickers';
import { splitCategoryBreadcrumbLabel } from '@/features/listing-wizard';
import { createListingWizardStep0Styles } from './styles';
import { CatalogSelectWizardView } from './screen';
import type { CatalogSelectWizardProps } from './types';
import { useNavigation } from '@react-navigation/native';

export function CatalogSelectWizard(props: CatalogSelectWizardProps) {
  const {
    title,
    onTitleChange,
    categoryPath,
    categoryBreadcrumbLabel,
    categoryTreeRoot,
    treeLoading,
    treeError,
    onTreeRetry,
    copy,
    titleMaxLen,
    titleMinLen,
  } = props;

  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);

  const navigation = useNavigation<any>();
  const { openCategoryPicker, openSubcategoryPicker, openRefineCategoryPicker } =
    useListingWizardCategoryPickers();

  const depth = categoryPath.length;
  const breadcrumbSegments = useMemo(
    () => (categoryBreadcrumbLabel ? splitCategoryBreadcrumbLabel(categoryBreadcrumbLabel) : []),
    [categoryBreadcrumbLabel],
  );

  const categoryPrimaryValue =
    (categoryPath[0]?.title ?? '') || breadcrumbSegments[0] || copy.subcategoryRowPlaceholder;
  const subcategoryValue =
    depth > 1 ? categoryPath[1]!.title : breadcrumbSegments[1] || copy.subcategoryRowPlaceholder;
  const subcategoryDisabled = depth < 1;

  const showRefineRow = depth > 2 || breadcrumbSegments.length > 2;
  const refineValue = useMemo(
    () => {
      if (depth > 2) return categoryPath.slice(2).map((s) => s.title).join(' · ');
      if (breadcrumbSegments.length > 2) return breadcrumbSegments.slice(2).join(' · ');
      return '';
    },
    [breadcrumbSegments, categoryPath, depth],
  );

  const titleTrim = title.trim();
  const showMinHint = titleTrim.length > 0 && titleTrim.length < titleMinLen;
  const titleStatus = showMinHint ? 'error' : 'default';
  const charCountText = `${Math.min(title.length, titleMaxLen)}/${titleMaxLen}`;

  const onChangeTitle = useCallback(
    (v: string) => {
      onTitleChange(v.length > titleMaxLen ? v.slice(0, titleMaxLen) : v);
    },
    [onTitleChange, titleMaxLen],
  );

  const nnavigationHome = useCallback(() => {
    navigation.navigate('Home');
  }, [navigation]);

  return (
    <CatalogSelectWizardView
      title={title}
      onChangeTitle={onChangeTitle}
      categoryPrimaryValue={categoryPrimaryValue}
      subcategoryValue={subcategoryValue}
      subcategoryDisabled={subcategoryDisabled}
      showRefineRow={showRefineRow}
      refineValue={refineValue}
      treeLoading={treeLoading}
      hasTreeRoot={Boolean(categoryTreeRoot)}
      treeError={treeError}
      onTreeRetry={onTreeRetry}
      titleStatus={titleStatus}
      titleErrorText={showMinHint ? copy.titleMinLengthHint : undefined}
      charCountText={charCountText}
      onPressCategory={openCategoryPicker}
      onPressSubcategory={openSubcategoryPicker}
      onPressRefineCategory={depth > 1 ? openRefineCategoryPicker : openSubcategoryPicker}
      copy={copy}
      nnavigationHome={nnavigationHome}
      styles={styles}
    />
  );
}

