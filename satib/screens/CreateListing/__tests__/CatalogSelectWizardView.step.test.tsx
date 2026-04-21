/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent } from '@testing-library/react-native';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      canGoBack: () => true,
    }),
  };
});

import {
  LISTING_WIZARD_TITLE_MAX_LEN,
  LISTING_WIZARD_TITLE_MIN_LEN,
  type ListingWizardCategoryNode,
  type ListingWizardCategorySegment,
} from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { CatalogSelectWizard } from '../components/CatalogSelectWizardView';
import type { CatalogSelectWizardCopy } from '../components/CatalogSelectWizardView/types';

const TITLE_MIN_LENGTH_HINT = `Минимум ${LISTING_WIZARD_TITLE_MIN_LEN} символов`;

const MOCK_COPY: CatalogSelectWizardCopy = {
  titleLabel: 'Название',
  titlePlaceholder: 'Введите название',
  titleMinLengthHint: TITLE_MIN_LENGTH_HINT,
  categoryRowLabel: 'Категория',
  subcategoryRowLabel: 'Подкатегория',
  subcategoryRowPlaceholder: 'Выберите',
  modalSlot0Title: 'Модалка 0',
  modalSlot1Title: 'Модалка 1',
  modalSlot2Title: 'Модалка 2',
  refineCategoryRowLabel: 'Уточнение',
  closeLabel: 'Закрыть',
  categoryModalSearchPlaceholder: 'Поиск…',
  retryLabel: 'Повторить',
  goHomeLabel: 'На главную',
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

type ExtraProps = Partial<React.ComponentProps<typeof CatalogSelectWizard>> & {
  pickerCloseSignal?: number;
  onPickerOpenChange?: (open: boolean) => void;
  onSelectLeafPath?: (path: ListingWizardCategorySegment[]) => void;
  onOpenSlotBlocked?: (reason: 'need_category' | 'need_depth') => void;
  categoryPath?: ListingWizardCategorySegment[];
};

function renderStep0(extra: ExtraProps = {}) {
  const onTitleChange = extra.onTitleChange ?? jest.fn();
  const onTreeRetry = extra.onTreeRetry ?? jest.fn();
  const onPickerOpenChange = extra.onPickerOpenChange ?? jest.fn();
  const onSelectLeafPath = extra.onSelectLeafPath ?? jest.fn();
  const onOpenSlotBlocked = extra.onOpenSlotBlocked ?? jest.fn();
  const categoryPath = extra.categoryPath ?? [];

  const stepProps: React.ComponentProps<typeof CatalogSelectWizard> = {
    title: extra.title ?? '',
    onTitleChange,
    categoryPath,
    categoryTreeRoot: extra.categoryTreeRoot !== undefined ? extra.categoryTreeRoot : SAMPLE_TREE,
    treeLoading: extra.treeLoading ?? false,
    treeError: extra.treeError ?? false,
    onTreeRetry,
    copy: extra.copy ?? MOCK_COPY,
    titleMaxLen: extra.titleMaxLen ?? LISTING_WIZARD_TITLE_MAX_LEN,
    titleMinLen: extra.titleMinLen ?? LISTING_WIZARD_TITLE_MIN_LEN,
  };

  const treeRoot = extra.categoryTreeRoot !== undefined ? extra.categoryTreeRoot : SAMPLE_TREE;

  const result = renderWithRestyle(
    <LinguiProvider>
      <ListingWizardCategoryPickersProvider
        categoryTreeRoot={treeRoot}
        treeLoading={extra.treeLoading ?? false}
        treeError={extra.treeError ?? false}
        categoryPath={categoryPath}
        pickerCloseSignal={extra.pickerCloseSignal ?? 0}
        onPickerOpenChange={onPickerOpenChange}
        onSelectLeafPath={onSelectLeafPath}
        onOpenSlotBlocked={onOpenSlotBlocked}
        modalSlot0Title={MOCK_COPY.modalSlot0Title}
        modalSlot1Title={MOCK_COPY.modalSlot1Title}
        modalSlot2Title={MOCK_COPY.modalSlot2Title}
        closeLabel={MOCK_COPY.closeLabel}
        searchPlaceholder={MOCK_COPY.categoryModalSearchPlaceholder}
      >
        <CatalogSelectWizard {...stepProps} />
      </ListingWizardCategoryPickersProvider>
    </LinguiProvider>,
  );
  return { ...result, onTitleChange, onTreeRetry, onPickerOpenChange, onSelectLeafPath, stepProps };
}

describe('CatalogSelectWizard', () => {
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
      title: 'abcd',
      titleMinLen: LISTING_WIZARD_TITLE_MIN_LEN,
    });
    expect(getByTestId('listing-wizard-step-0-title')).toBeTruthy();
    expect(getByText(TITLE_MIN_LENGTH_HINT)).toBeTruthy();
  });

  it('shows character count from controlled title prop', () => {
    function Root({ title: t }: { title: string }) {
      return (
        <LinguiProvider>
          <ListingWizardCategoryPickersProvider
            categoryTreeRoot={SAMPLE_TREE}
            treeLoading={false}
            treeError={false}
            categoryPath={[]}
            pickerCloseSignal={0}
            onPickerOpenChange={jest.fn()}
            onSelectLeafPath={jest.fn()}
            onOpenSlotBlocked={jest.fn()}
            modalSlot0Title={MOCK_COPY.modalSlot0Title}
            modalSlot1Title={MOCK_COPY.modalSlot1Title}
            modalSlot2Title={MOCK_COPY.modalSlot2Title}
            closeLabel={MOCK_COPY.closeLabel}
            searchPlaceholder={MOCK_COPY.categoryModalSearchPlaceholder}
          >
            <CatalogSelectWizard
              title={t}
              onTitleChange={jest.fn()}
              categoryPath={[]}
              categoryTreeRoot={SAMPLE_TREE}
              treeLoading={false}
              treeError={false}
              onTreeRetry={jest.fn()}
              copy={MOCK_COPY}
              titleMaxLen={LISTING_WIZARD_TITLE_MAX_LEN}
              titleMinLen={LISTING_WIZARD_TITLE_MIN_LEN}
            />
          </ListingWizardCategoryPickersProvider>
        </LinguiProvider>
      );
    }
    const { getByText, rerender } = renderWithRestyle(<Root title='abc' />);
    expect(getByText(`3/${LISTING_WIZARD_TITLE_MAX_LEN}`)).toBeTruthy();
    rerender(<Root title='hello' />);
    expect(getByText(`5/${LISTING_WIZARD_TITLE_MAX_LEN}`)).toBeTruthy();
  });

  it('does not open category modal while tree is loading', () => {
    const { getByTestId, onPickerOpenChange } = renderStep0({
      treeLoading: true,
      categoryTreeRoot: SAMPLE_TREE,
    });
    fireEvent.press(getByTestId('listing-wizard-step-0-category'));
    expect(onPickerOpenChange).not.toHaveBeenCalledWith(true);
  });

  it('picks a leaf path through category modal slot 0', () => {
    const { getByTestId, onSelectLeafPath } = renderStep0({});
    fireEvent.press(getByTestId('listing-wizard-step-0-category'));
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-option-cat-a'));
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-option-leaf-1'));
    expect(onSelectLeafPath).toHaveBeenCalledWith([
      { id: 'cat-a', title: 'Категория A' },
      { id: 'leaf-1', title: 'Лист 1' },
    ]);
  });

  it('modal close goes back one level then leaf can be chosen (slot 0)', () => {
    const { getByTestId, onSelectLeafPath } = renderStep0({});
    fireEvent.press(getByTestId('listing-wizard-step-0-category'));
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-option-cat-a'));
    expect(getByTestId('listing-wizard-category-modal-0-option-leaf-1')).toBeTruthy();
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-close-button'));
    expect(getByTestId('listing-wizard-category-modal-0-option-cat-a')).toBeTruthy();
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-option-cat-a'));
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-option-leaf-1'));
    expect(onSelectLeafPath).toHaveBeenCalledWith([
      { id: 'cat-a', title: 'Категория A' },
      { id: 'leaf-1', title: 'Лист 1' },
    ]);
  });

  it('can search and pick a leaf path (slot 0)', () => {
    const { getByTestId, onSelectLeafPath } = renderStep0({});
    fireEvent.press(getByTestId('listing-wizard-step-0-category'));

    fireEvent.changeText(getByTestId('listing-wizard-category-modal-0-search-input'), 'лист');
    fireEvent.press(getByTestId('listing-wizard-category-modal-0-option-cat-a__leaf-1'));

    expect(onSelectLeafPath).toHaveBeenCalledWith([
      { id: 'cat-a', title: 'Категория A' },
      { id: 'leaf-1', title: 'Лист 1' },
    ]);
  });

  it('closes picker when pickerCloseSignal changes', () => {
    const onPickerOpenChange = jest.fn();

    function Root({ sig }: { sig: number }) {
      return (
        <LinguiProvider>
          <ListingWizardCategoryPickersProvider
            categoryTreeRoot={SAMPLE_TREE}
            treeLoading={false}
            treeError={false}
            categoryPath={[]}
            pickerCloseSignal={sig}
            onPickerOpenChange={onPickerOpenChange}
            onSelectLeafPath={jest.fn()}
            onOpenSlotBlocked={jest.fn()}
            modalSlot0Title={MOCK_COPY.modalSlot0Title}
            modalSlot1Title={MOCK_COPY.modalSlot1Title}
            modalSlot2Title={MOCK_COPY.modalSlot2Title}
            closeLabel={MOCK_COPY.closeLabel}
            searchPlaceholder={MOCK_COPY.categoryModalSearchPlaceholder}
          >
            <CatalogSelectWizard
              title=''
              onTitleChange={jest.fn()}
              categoryPath={[]}
              categoryTreeRoot={SAMPLE_TREE}
              treeLoading={false}
              treeError={false}
              onTreeRetry={jest.fn()}
              copy={MOCK_COPY}
              titleMaxLen={LISTING_WIZARD_TITLE_MAX_LEN}
              titleMinLen={LISTING_WIZARD_TITLE_MIN_LEN}
            />
          </ListingWizardCategoryPickersProvider>
        </LinguiProvider>
      );
    }

    const { getByTestId, rerender } = renderWithRestyle(<Root sig={0} />);
    fireEvent.press(getByTestId('listing-wizard-step-0-category'));
    expect(onPickerOpenChange).toHaveBeenCalledWith(true);
    rerender(<Root sig={1} />);
    expect(onPickerOpenChange).toHaveBeenCalledWith(false);
  });
});
