/* eslint-disable lingui/no-unlocalized-strings */
import React, { useState } from 'react';
import { View } from 'react-native';

import {
  LISTING_WIZARD_TITLE_MAX_LEN,
  LISTING_WIZARD_TITLE_MIN_LEN,
  type ListingWizardCategoryNode,
  type ListingWizardCategorySegment,
} from '@/features/listing-wizard';

import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { CatalogSelectWizard } from '../components/CatalogSelectWizardView';
import type { CatalogSelectWizardCopy } from '../components/CatalogSelectWizardView';

const TITLE_MIN_LENGTH_HINT = `Минимум ${LISTING_WIZARD_TITLE_MIN_LEN} символов`;

const MOCK_COPY: CatalogSelectWizardCopy = {
  titleLabel: 'Название объявления',
  titlePlaceholder: 'Укажите название. Это заголовок вашего объявления.',
  titleMinLengthHint: TITLE_MIN_LENGTH_HINT,
  categoryRowLabel: 'Категория',
  subcategoryRowLabel: 'Подкатегория',
  subcategoryRowPlaceholder: 'Выберите',
  modalSlot0Title: 'Выбор категории',
  modalSlot1Title: 'Подкатегория',
  modalSlot2Title: 'Уточнение категории',
  refineCategoryRowLabel: 'Уточнение',
  closeLabel: 'Закрыть',
  categoryModalSearchPlaceholder: 'Поиск по категориям…',
  retryLabel: 'Повторить',
  goHomeLabel: 'На главную',
  treeLoadErrorDescription: 'Не удалось загрузить категории',
};

const SAMPLE_TREE: ListingWizardCategoryNode = {
  id: 'root',
  title: 'Все',
  children: [
    {
      id: 'cat-a',
      title: 'Категория A',
      children: [{ id: 'leaf-1', title: 'Лист категории', children: [] }],
    },
  ],
};

type ShellProps = {
  initialTitle?: string;
  initialPath?: ListingWizardCategorySegment[];
  categoryTreeRoot?: ListingWizardCategoryNode | null;
  treeLoading?: boolean;
  treeError?: boolean;
};

function Step0FixtureShell({
  initialTitle = '',
  initialPath = [],
  categoryTreeRoot = SAMPLE_TREE,
  treeLoading = false,
  treeError = false,
}: ShellProps) {
  const [title, setTitle] = useState(initialTitle);
  const [categoryPath, setCategoryPath] = useState<ListingWizardCategorySegment[]>(initialPath);

  return (
    <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 12 }}>
      <ListingWizardCategoryPickersProvider
        categoryTreeRoot={categoryTreeRoot}
        treeLoading={treeLoading}
        treeError={treeError}
        categoryPath={categoryPath}
        pickerCloseSignal={0}
        onPickerOpenChange={() => undefined}
        onSelectLeafPath={setCategoryPath}
        onOpenSlotBlocked={() => undefined}
        modalSlot0Title={MOCK_COPY.modalSlot0Title}
        modalSlot1Title={MOCK_COPY.modalSlot1Title}
        modalSlot2Title={MOCK_COPY.modalSlot2Title}
        closeLabel={MOCK_COPY.closeLabel}
        searchPlaceholder={MOCK_COPY.categoryModalSearchPlaceholder}
      >
        <CatalogSelectWizard
          title={title}
          onTitleChange={setTitle}
          categoryPath={categoryPath}
          categoryTreeRoot={categoryTreeRoot}
          treeLoading={treeLoading}
          treeError={treeError}
          onTreeRetry={() => undefined}
          copy={MOCK_COPY}
          titleMaxLen={LISTING_WIZARD_TITLE_MAX_LEN}
          titleMinLen={LISTING_WIZARD_TITLE_MIN_LEN}
        />
      </ListingWizardCategoryPickersProvider>
    </View>
  );
}

export default {
  Loading: () => <Step0FixtureShell treeLoading categoryTreeRoot={null} />,
  TreeError: () => <Step0FixtureShell treeError categoryTreeRoot={null} />,
  ReadyEmpty: () => <Step0FixtureShell />,
  TitleBelowMin: () => <Step0FixtureShell initialTitle='Коро' />,
  /** Валидный title (≥ min length) + путь до листа в SAMPLE_TREE. */
  SelectedLeafPath: () => (
    <Step0FixtureShell
      initialTitle='01234'
      initialPath={[
        { id: 'cat-a', title: 'Категория A' },
        { id: 'leaf-1', title: 'Лист категории' },
      ]}
    />
  ),
};
