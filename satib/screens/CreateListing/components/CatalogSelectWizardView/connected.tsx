import { useTheme } from '@shopify/restyle';
import { useCallback, useMemo } from 'react';

import { useListingWizardCategoryPickers } from '@/components/Organisms/ListingWizardCategoryPickers';
import { splitCategoryBreadcrumbLabel } from '@/features/listing-wizard';
import type { AppRestyleTheme } from '@/theme';
import { useNavigation } from '@react-navigation/native';
import { CatalogSelectWizardView } from './screen';
import { createListingWizardStep0Styles } from './styles';
import type { CatalogSelectWizardProps } from './types';

const useNavigationActions = () => {
  const navigation = useNavigation<any>();
  const navigationHome = useCallback(() => {
    navigation.navigate('Home');
  }, [navigation]);
  return { navigationHome };
};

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


  const { navigationHome } = useNavigationActions();

  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);

  const {
    openCategoryPicker,
    openSubcategoryPicker,
    openRefineCategoryPicker
  } = useListingWizardCategoryPickers();

  const depth = categoryPath.length;
  const breadcrumbSegments = useMemo(
    () => (categoryBreadcrumbLabel ? splitCategoryBreadcrumbLabel(categoryBreadcrumbLabel) : []),
    [categoryBreadcrumbLabel],
  );

  // memoize the categoryPrimaryValue, subcategoryValue, subcategoryDisabled, showRefineRow, refineValue
  // using useMemo
  // and return them as an object
  const {
    categoryPrimaryValue,
    subcategoryValue,
    subcategoryDisabled,
    showRefineRow,
    refineValue,
  } = useMemo(() => {
    const breadcrumbLen = breadcrumbSegments.length;
    const placeholder = copy.subcategoryRowPlaceholder;
    const categoryPrimaryValue =
      [categoryPath[0]?.title ?? '', breadcrumbSegments[0] ?? '', placeholder].find(Boolean) ?? '';
    const subcategoryValue =
      depth > 1 ? categoryPath[1]!.title : breadcrumbSegments[1] || placeholder;
    const subcategoryDisabled = depth < 1;
    const showRefineRow = depth > 2 || breadcrumbLen > 2;
    let refineValue = '';
    if (depth > 2) {
      refineValue = categoryPath.slice(2).map((s) => s.title).join(' · ');
    } else if (breadcrumbLen > 2) {
      refineValue = breadcrumbSegments.slice(2).join(' · ');
    }
    return {
      categoryPrimaryValue,
      subcategoryValue,
      subcategoryDisabled,
      showRefineRow,
      refineValue,
    };
  }, [breadcrumbSegments, categoryPath, copy.subcategoryRowPlaceholder, depth]);

  // memoize the titleStatus, charCountText, titleErrorText
  // using useMemo
  // and return them as an object
  const { titleStatus, charCountText, titleErrorText } = useMemo(() => {
    const titleTrim = title.trim();
    const showMinHint = titleTrim.length > 0 && titleTrim.length < titleMinLen;
    return {
      titleStatus: (showMinHint ? 'error' : 'default') as 'default' | 'error',
      charCountText: `${Math.min(title.length, titleMaxLen)}/${titleMaxLen}`,
      titleErrorText: showMinHint ? copy.titleMinLengthHint : undefined,
    };
  }, [copy.titleMinLengthHint, title, titleMaxLen, titleMinLen]);

  // memoize the onPressRefineCategory
  // using useMemo
  // and return it as a function
  const onPressRefineCategory = useMemo(
    () => (depth > 1 ? openRefineCategoryPicker : openSubcategoryPicker),
    [depth, openRefineCategoryPicker, openSubcategoryPicker],
  );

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
      titleErrorText={titleErrorText}
      charCountText={charCountText}
      onPressCategory={openCategoryPicker}
      onPressSubcategory={openSubcategoryPicker}
      onPressRefineCategory={onPressRefineCategory}
      copy={copy}
      navigationHome={navigationHome}
      styles={styles}
    />
  );
}

