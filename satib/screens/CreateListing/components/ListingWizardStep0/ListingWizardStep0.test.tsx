/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import {
  LISTING_WIZARD_TITLE_MAX_LEN,
  LISTING_WIZARD_TITLE_MIN_LEN,
  type ListingWizardCategoryNode,
} from '@/features/listing-wizard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ListingWizardStep0 } from './ListingWizardStep0';
import type { ListingWizardStep0Copy } from './ListingWizardStep0.types';

const MOCK_COPY: ListingWizardStep0Copy = {
  titleLabel: 'Название',
  titlePlaceholder: 'Введите название',
  titleMinLengthHint: 'Минимум 16 символов',
  categoryRowLabel: 'Категория',
  subcategoryRowLabel: 'Подкатегория',
  subcategoryRowPlaceholder: 'Выберите',
  pickModalTitle: 'Категория',
  closeLabel: 'Закрыть',
  retryLabel: 'Повторить',
  treeLoadErrorDescription: 'Ошибка дерева',
};

const SAMPLE_TREE: ListingWizardCategoryNode = {
  id: 'root',
  title: 'Root',
  children: [
    {
      id: 'cat-a',
      title: 'Категория A',
      children: [{ id: 'leaf-1', title: 'Лист 1', children: [] }],
    },
  ],
};

type ExtraProps = Partial<React.ComponentProps<typeof ListingWizardStep0>>;

function renderStep0(extra: ExtraProps = {}) {
  const onTitleChange = extra.onTitleChange ?? jest.fn();
  const onCategoryPathChange = extra.onCategoryPathChange ?? jest.fn();
  const onTreeRetry = extra.onTreeRetry ?? jest.fn();
  const onPickerOpenChange = extra.onPickerOpenChange ?? jest.fn();

  const props: React.ComponentProps<typeof ListingWizardStep0> = {
    title: extra.title ?? '',
    onTitleChange,
    categoryPath: extra.categoryPath ?? [],
    onCategoryPathChange,
    categoryTreeRoot: extra.categoryTreeRoot !== undefined ? extra.categoryTreeRoot : SAMPLE_TREE,
    treeLoading: extra.treeLoading ?? false,
    treeError: extra.treeError ?? false,
    onTreeRetry,
    copy: extra.copy ?? MOCK_COPY,
    titleMaxLen: extra.titleMaxLen ?? LISTING_WIZARD_TITLE_MAX_LEN,
    titleMinLen: extra.titleMinLen ?? LISTING_WIZARD_TITLE_MIN_LEN,
    onPickerOpenChange,
    pickerCloseSignal: extra.pickerCloseSignal ?? 0,
  };

  const result = renderWithRestyle(<ListingWizardStep0 {...props} />);
  return { ...result, onTitleChange, onCategoryPathChange, onTreeRetry, onPickerOpenChange, props };
}

describe('ListingWizardStep0', () => {
  it('shows activity indicator while tree loads and root is missing', () => {
    const { getByTestId } = renderStep0({ treeLoading: true, categoryTreeRoot: null });
    expect(getByTestId('listing-wizard-step-0-tree-loading')).toBeTruthy();
  });

  it('shows error panel and calls onTreeRetry', () => {
    const { getByText, getByTestId, onTreeRetry } = renderStep0({
      treeError: true,
      categoryTreeRoot: null,
      treeLoading: false,
    });
    expect(getByText('Ошибка дерева')).toBeTruthy();
    fireEvent.press(getByTestId('listing-wizard-step-0-tree-retry'));
    expect(onTreeRetry).toHaveBeenCalledTimes(1);
  });

  it('truncates title to titleMaxLen', () => {
    const long = 'x'.repeat(LISTING_WIZARD_TITLE_MAX_LEN + 12);
    const { getByTestId, onTitleChange } = renderStep0({ titleMaxLen: LISTING_WIZARD_TITLE_MAX_LEN });
    fireEvent.changeText(getByTestId('listing-wizard-step-0-title-input'), long);
    expect(onTitleChange).toHaveBeenCalledWith('x'.repeat(LISTING_WIZARD_TITLE_MAX_LEN));
  });

  it('shows min-length hint when title is non-empty but shorter than titleMinLen', () => {
    const { getByTestId, getByText } = renderStep0({
      title: 'short',
      titleMinLen: LISTING_WIZARD_TITLE_MIN_LEN,
    });
    expect(getByTestId('listing-wizard-step-0-title')).toBeTruthy();
    expect(getByText('Минимум 16 символов')).toBeTruthy();
  });

  it('shows character count from controlled title prop', () => {
    const { getByText, rerender, props } = renderStep0({ title: 'abc' });
    expect(getByText(`3/${LISTING_WIZARD_TITLE_MAX_LEN}`)).toBeTruthy();
    rerender(<ListingWizardStep0 {...props} title='hello' />);
    expect(getByText(`5/${LISTING_WIZARD_TITLE_MAX_LEN}`)).toBeTruthy();
  });

  it('does not open category modal while tree is loading', () => {
    const { getByTestId, onPickerOpenChange } = renderStep0({
      treeLoading: true,
      categoryTreeRoot: SAMPLE_TREE,
    });
    fireEvent.press(getByTestId('listing-wizard-step-0-category.inputRow'));
    expect(onPickerOpenChange).not.toHaveBeenCalledWith(true);
  });

  it('picks a leaf path through the category modal', () => {
    const { getByTestId, onCategoryPathChange } = renderStep0({});
    fireEvent.press(getByTestId('listing-wizard-step-0-category.inputRow'));
    fireEvent.press(getByTestId('listing-wizard-category-option-cat-a'));
    fireEvent.press(getByTestId('listing-wizard-category-option-leaf-1'));
    expect(onCategoryPathChange).toHaveBeenCalledWith([
      { id: 'cat-a', title: 'Категория A' },
      { id: 'leaf-1', title: 'Лист 1' },
    ]);
  });

  it('modal close goes back one level then leaf can be chosen', () => {
    const { getByTestId, onCategoryPathChange } = renderStep0({});
    fireEvent.press(getByTestId('listing-wizard-step-0-category.inputRow'));
    fireEvent.press(getByTestId('listing-wizard-category-option-cat-a'));
    expect(getByTestId('listing-wizard-category-option-leaf-1')).toBeTruthy();
    fireEvent.press(getByTestId('listing-wizard-category-modal-close-button'));
    expect(getByTestId('listing-wizard-category-option-cat-a')).toBeTruthy();
    fireEvent.press(getByTestId('listing-wizard-category-option-cat-a'));
    fireEvent.press(getByTestId('listing-wizard-category-option-leaf-1'));
    expect(onCategoryPathChange).toHaveBeenCalledWith([
      { id: 'cat-a', title: 'Категория A' },
      { id: 'leaf-1', title: 'Лист 1' },
    ]);
  });

  it('closes picker when pickerCloseSignal changes', () => {
    const { getByTestId, onPickerOpenChange, rerender, props } = renderStep0({});
    fireEvent.press(getByTestId('listing-wizard-step-0-category.inputRow'));
    expect(onPickerOpenChange).toHaveBeenCalledWith(true);
    rerender(<ListingWizardStep0 {...props} pickerCloseSignal={1} />);
    expect(onPickerOpenChange).toHaveBeenCalledWith(false);
  });
});
