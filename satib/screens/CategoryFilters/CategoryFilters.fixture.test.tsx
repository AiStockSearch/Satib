/* eslint-disable lingui/no-unlocalized-strings */
import { fireEvent, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ListingWizardCategoryNode } from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import fixtures from './CategoryFilters.fixture';
import { CategoryFiltersWrapper } from './CategoryFilters.wrapper';
import type { CategoryFiltersViewModel } from './CategoryFilters.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('react-native-safe-area-context', () => {
  return {
    SafeAreaProvider: ({ children }: { children: import('react').ReactNode }) => children,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeader: () => React.createElement(View, { testID: 'app-header-mock' }),
  };
});

jest.mock('@/components/Molecules/SmoothToggleSwitch', () => {
  const React = require('react');
  const { Pressable } = require('react-native');
  return {
    SmoothToggleSwitch: ({
      testID,
      value,
      onValueChange,
      disabled,
    }: {
      testID?: string;
      value: boolean;
      onValueChange: (next: boolean) => void;
      disabled?: boolean;
    }) =>
      React.createElement(Pressable, {
        testID,
        accessibilityRole: 'switch',
        accessibilityState: { checked: value, disabled: Boolean(disabled) },
        disabled: Boolean(disabled),
        onPress: () => {
          if (disabled) return;
          onValueChange(!value);
        },
      }),
  };
});

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient();
  return render(
    <LinguiProvider>
      <QueryClientProvider client={queryClient}>
        <AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>
      </QueryClientProvider>
    </LinguiProvider>
  );
}

describe('CategoryFilters fixtures', () => {
  it('exports expected scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Default', 'WithPickedMap']));
  });

  it('renders default scenario', () => {
    const Scenario = fixtures.Default as React.ComponentType;
    const { getByTestId } = renderWithProviders(<Scenario />);
    expect(getByTestId('category-filters-screen')).toBeTruthy();
  });

  it('renders picked map scenario', () => {
    const Scenario = fixtures.WithPickedMap as React.ComponentType;
    const { getByTestId } = renderWithProviders(<Scenario />);
    expect(getByTestId('category-filters-screen')).toBeTruthy();
  });

  it('passes dynamicAttributes in apply flow payload for HomeSearch summary pipeline', () => {
    const mockOnApplyDraft = jest.fn();
    const categoryTree: ListingWizardCategoryNode = {
      id: 'root',
      title: 'Root',
      children: [{ id: 'electronics', title: 'Электроника', children: [] }],
    };
    const vm: CategoryFiltersViewModel = {
      title: 'Фильтры',
      clearLabel: 'Очистить',
      categorySelectionClearLabel: 'Снять выбор',
      applyLabel: 'Начать поиск',
      categoryLabel: 'Категория',
      locationLabel: 'Местоположение',
      locationCountryRowLabel: 'Страна',
      locationDistrictRowLabel: 'Район',
      priceLabel: 'Цена, сум',
      conditionLabel: 'Состояние',
      anyConditionLabel: 'Любое',
      newConditionLabel: 'Новое',
      usedConditionLabel: 'Б/у',
      diagonalLabel: 'Диагональ экрана',
      processorManufacturerLabel: 'Производитель процессора',
      processorManufacturerPlaceholder: 'Введите название...',
      processorModelLabel: 'Модель процессора',
      processorModelPlaceholder: 'Выберите модели...',
      ratingLabel: 'Рейтинг продавца',
      ratingFromLabel: 'От',
      ratingToLabel: 'До',
      exchangeLabel: 'Товары на обмен',
      chooseOnYandexMapLabel: 'Выбрать точку на карте',
      chooseInWebViewMapLabel: 'Открыть карту в WebView',
      byGeolocationLabel: 'Определить по геолокации',
      selectedCategory: 'Электроника',
      selectedLocation: 'Ташкент',
      subcategoryRowLabel: 'Подкатегория',
      refineCategoryRowLabel: 'Уточнение',
      categorySelectPlaceholder: 'Выберите',
      categoryModalSlot0Title: 'Выбор категории',
      categoryModalSlot1Title: 'Выбор подкатегории',
      categoryModalSlot2Title: 'Уточнение категории',
      categorySearchPlaceholder: 'Поиск по категориям…',
      categoryTreeErrorTitle: 'Не удалось загрузить категории',
      modalCloseLabel: 'Закрыть',
      locationCountryClearA11y: 'Сбросить страну',
      locationDistrictClearA11y: 'Сбросить регион',
    };

    const { getByTestId, getByText } = renderWithProviders(
      <CategoryFiltersWrapper
        vm={vm}
        locale='ru'
        categoryTreeRoot={categoryTree}
        categoryTreeLoading={false}
        categoryTreeError={false}
        onCategoryTreeRetry={() => undefined}
        adsRegionsTree={undefined}
        adsRegionsTreeLoading={false}
        adsRegionsTreeError={false}
        onAdsRegionsTreeRetry={() => undefined}
        diagonalOptions={['21.5"']}
        initialValues={{
          category: 'Электроника',
          categoryPath: [{ id: 'electronics', title: 'Электроника' }],
          location: 'Ташкент',
          locationSearchRegionSlug: '',
          locationCountryId: '',
          locationDistrictId: '',
          minPrice: '',
          maxPrice: '',
          condition: 'any',
          diagonal: ['21.5"'],
          processorManufacturers: ['cyrix'],
          processorModels: [],
          ratingFrom: '0',
          ratingTo: '10',
          exchangeEnabled: false,
          mapSource: 'list',
          mapLat: '',
          mapLng: '',
          mapAddress: '',
          dynamicAttributes: {},
        }}
        pickedMap={undefined}
        onOpenMapPicker={() => undefined}
        onMapSourceSelected={() => undefined}
        onClose={() => undefined}
        onApplyDraft={mockOnApplyDraft}
        onClear={() => undefined}
        onCategorySlotBlocked={() => undefined}
      />
    );

    fireEvent.changeText(getByTestId('category-filters-dynamic-model'), 'A54');
    fireEvent.press(getByText('Начать поиск'));

    expect(mockOnApplyDraft).toHaveBeenCalledWith(
      expect.objectContaining({
        dynamicAttributes: { model: 'A54' },
      })
    );
  });
});
