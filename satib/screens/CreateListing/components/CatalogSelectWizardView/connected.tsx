import { useTheme } from '@shopify/restyle';
import React, { useCallback, useMemo } from 'react';

import type { AppRestyleTheme } from '@/theme';
import { useListingWizardCategoryPickers } from '@/components/Organisms/ListingWizardCategoryPickers';
import { createListingWizardStep0Styles } from './styles';
import { CatalogSelectWizardView } from './screen';
import type { CatalogSelectWizardProps } from './types';

export function CatalogSelectWizard(props: CatalogSelectWizardProps) {
  const {
    title,
    onTitleChange,
    categoryPath,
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

  const { openCategoryPicker, openSubcategoryPicker, openRefineCategoryPicker } =
    useListingWizardCategoryPickers();

  const categoryPrimaryValue = (categoryPath[0]?.title ?? '') || copy.subcategoryRowPlaceholder;
  const subcategoryValue =
    categoryPath.length > 1 ? categoryPath[categoryPath.length - 1]!.title : copy.subcategoryRowPlaceholder;
  const subcategoryDisabled = categoryPath.length < 1;

  const showRefineRow = categoryPath.length > 2;
  const refineValue = useMemo(() => categoryPath.slice(1, -1).map((s) => s.title).join(' · '), [categoryPath]);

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
      onPressRefineCategory={openRefineCategoryPicker}
      copy={copy}
      styles={styles}
    />
  );
}

