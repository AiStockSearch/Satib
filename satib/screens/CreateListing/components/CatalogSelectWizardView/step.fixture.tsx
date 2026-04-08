/* eslint-disable lingui/no-unlocalized-strings */
import { useTheme } from '@shopify/restyle';
import React, { useMemo, useState } from 'react';

import type { AppRestyleTheme } from '@/theme';

import { CatalogSelectWizardView } from './screen';
import { createListingWizardStep0Styles } from './styles';

const baseCopy = {
  titleLabel: 'Заголовок',
  titlePlaceholder: 'Например: Куртка зимняя, новая',
  categoryRowLabel: 'Категория',
  subcategoryRowLabel: 'Подкатегория',
  subcategoryRowPlaceholder: 'Выберите…',
  refineCategoryRowLabel: 'Уточнить категорию',
  retryLabel: 'Повторить',
  goHomeLabel: 'На главную',
  treeLoadErrorDescription: 'Не удалось загрузить дерево категорий.',
};

export default {
  Empty: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);
    const [title, setTitle] = useState('');

    return (
      <CatalogSelectWizardView
        title={title}
        onChangeTitle={setTitle}
        categoryPrimaryValue={baseCopy.subcategoryRowPlaceholder}
        subcategoryValue={baseCopy.subcategoryRowPlaceholder}
        subcategoryDisabled={true}
        showRefineRow={false}
        refineValue=''
        treeLoading={false}
        hasTreeRoot={true}
        treeError={false}
        onTreeRetry={() => undefined}
        titleStatus='default'
        charCountText='0/80'
        onPressCategory={() => undefined}
        onPressSubcategory={() => undefined}
        onPressRefineCategory={() => undefined}
        copy={baseCopy}
        styles={styles}
      />
    );
  },

  FilledCategory: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);
    const [title, setTitle] = useState('Куртка зимняя');

    return (
      <CatalogSelectWizardView
        title={title}
        onChangeTitle={setTitle}
        categoryPrimaryValue='Одежда'
        subcategoryValue='Куртки'
        subcategoryDisabled={false}
        showRefineRow={false}
        refineValue=''
        treeLoading={false}
        hasTreeRoot={true}
        treeError={false}
        onTreeRetry={() => undefined}
        titleStatus='default'
        charCountText='13/80'
        onPressCategory={() => undefined}
        onPressSubcategory={() => undefined}
        onPressRefineCategory={() => undefined}
        copy={baseCopy}
        styles={styles}
      />
    );
  },

  WithRefineRow: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);
    const [title, setTitle] = useState('Диван раскладной');

    return (
      <CatalogSelectWizardView
        title={title}
        onChangeTitle={setTitle}
        categoryPrimaryValue='Мебель'
        subcategoryValue='Диваны'
        subcategoryDisabled={false}
        showRefineRow={true}
        refineValue='Угловые · Для гостиной'
        treeLoading={false}
        hasTreeRoot={true}
        treeError={false}
        onTreeRetry={() => undefined}
        titleStatus='default'
        charCountText='16/80'
        onPressCategory={() => undefined}
        onPressSubcategory={() => undefined}
        onPressRefineCategory={() => undefined}
        copy={baseCopy}
        styles={styles}
      />
    );
  },

  TreeLoading: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);
    const [title, setTitle] = useState('');

    return (
      <CatalogSelectWizardView
        title={title}
        onChangeTitle={setTitle}
        categoryPrimaryValue={baseCopy.subcategoryRowPlaceholder}
        subcategoryValue={baseCopy.subcategoryRowPlaceholder}
        subcategoryDisabled={true}
        showRefineRow={false}
        refineValue=''
        treeLoading={true}
        hasTreeRoot={false}
        treeError={false}
        onTreeRetry={() => undefined}
        titleStatus='default'
        charCountText='0/80'
        onPressCategory={() => undefined}
        onPressSubcategory={() => undefined}
        onPressRefineCategory={() => undefined}
        copy={baseCopy}
        styles={styles}
      />
    );
  },

  TreeError: () => {
    const theme = useTheme<AppRestyleTheme>();
    const styles = useMemo(() => createListingWizardStep0Styles(theme.colors), [theme.colors]);
    const [title, setTitle] = useState('Стол');

    return (
      <CatalogSelectWizardView
        title={title}
        onChangeTitle={setTitle}
        categoryPrimaryValue='Мебель'
        subcategoryValue='Столы'
        subcategoryDisabled={false}
        showRefineRow={false}
        refineValue=''
        treeLoading={false}
        hasTreeRoot={false}
        treeError={true}
        onTreeRetry={() => undefined}
        titleStatus='default'
        charCountText='4/80'
        onPressCategory={() => undefined}
        onPressSubcategory={() => undefined}
        onPressRefineCategory={() => undefined}
        copy={baseCopy}
        styles={styles}
      />
    );
  },
};
