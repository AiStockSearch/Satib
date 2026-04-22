/* eslint-disable lingui/no-unlocalized-strings */
import { fireEvent, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ListingWizardCategoryNode } from '@/features/listing-wizard';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { s } from '@/utils/scale';
import fixtures from './CategoryFilters.fixture';
import { CategoryFiltersWrapper } from './CategoryFilters.wrapper';
import type { CategoryFiltersViewModel } from './CategoryFilters.types';
import { createCategoryFiltersDefaultInitialValues } from './hooks/useCategoryFiltersState';
import { deriveCityLabel } from './CategoryFilters.connected';

const safeAreaInsetsMock = { top: 0, right: 0, bottom: 0, left: 0 };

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
    useSafeAreaInsets: () => safeAreaInsetsMock,
  };
});

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    AppHeader: ({ rightActions }: { rightActions?: Array<{ onPress?: () => void }> }) =>
      React.createElement(
        View,
        { testID: 'app-header-mock' },
        React.createElement(Pressable, {
          testID: 'app-header-clear-action',
          onPress: () => rightActions?.[0]?.onPress?.(),
        })
      ),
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
      vehiclePickSearchPlaceholder: 'Поиск...',
      vehicleApplyLabel: 'Применить',
      vehicleCascade: {
        kindLabel: 'Вид транспорта',
        yearLabel: 'Год',
        makeLabel: 'Марка',
        modelLabel: 'Модель',
        emptyList: 'Ошибка',
        retryLabel: 'Повторить',
        kindAuto: 'Легковой',
        kindTruck: 'Грузовой',
        kindMoto: 'Мото',
        kindBoat: 'Водный',
        modalKindTitle: 'Вид транспорта',
        modalYearTitle: 'Год',
        modalMakeTitle: 'Марка',
        modalModelTitle: 'Модель',
      },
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

  it('resets visible values when clear action is pressed', () => {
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
      vehiclePickSearchPlaceholder: 'Поиск...',
      vehicleApplyLabel: 'Применить',
      vehicleCascade: {
        kindLabel: 'Вид транспорта',
        yearLabel: 'Год',
        makeLabel: 'Марка',
        modelLabel: 'Модель',
        emptyList: 'Ошибка',
        retryLabel: 'Повторить',
        kindAuto: 'Легковой',
        kindTruck: 'Грузовой',
        kindMoto: 'Мото',
        kindBoat: 'Водный',
        modalKindTitle: 'Вид транспорта',
        modalYearTitle: 'Год',
        modalMakeTitle: 'Марка',
        modalModelTitle: 'Модель',
      },
    };

    const { getByTestId } = renderWithProviders(
      <CategoryFiltersWrapper
        vm={vm}
        locale='ru'
        categoryTreeRoot={null}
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
          location: 'Узбекистан, Ташкент',
          locationSearchRegionSlug: '',
          locationCountryId: 'uzbekistan',
          locationDistrictId: 'tashkent',
          minPrice: '1000',
          maxPrice: '5000',
          condition: 'used',
          diagonal: ['21.5"'],
          processorManufacturers: ['cyrix'],
          processorModels: [],
          ratingFrom: '1',
          ratingTo: '8',
          exchangeEnabled: true,
          mapSource: 'webview',
          mapLat: '55.7',
          mapLng: '37.6',
          mapAddress: 'Москва',
          dynamicAttributes: {},
        }}
        pickedMap={undefined}
        onOpenMapPicker={() => undefined}
        onMapSourceSelected={() => undefined}
        onClose={() => undefined}
        onApplyDraft={() => undefined}
        onClear={() => undefined}
        onCategorySlotBlocked={() => undefined}
      />
    );

    fireEvent.changeText(getByTestId('category-filters-price-min'), '1234');
    fireEvent.press(getByTestId('app-header-clear-action'));

    expect(getByTestId('category-filters-select-category.input').props.value).toBe('Выберите');
    expect(getByTestId('category-filters-select-location-country.input').props.value).toBe('Выберите');
    expect(getByTestId('category-filters-select-location-district.input').props.value).toBe('Выберите');
    expect(getByTestId('category-filters-price-min').props.value).toBe('');
    expect(getByTestId('category-filters-price-max').props.value).toBe('');
  });

  it('pins apply CTA above bottom tabs and safe-area inset', () => {
    safeAreaInsetsMock.bottom = 12;
    const Scenario = fixtures.Default as React.ComponentType;
    const { getByTestId } = renderWithProviders(<Scenario />);
    const footer = getByTestId('category-filters-apply-footer');
    const flattenedStyle = Array.isArray(footer.props.style)
      ? Object.assign({}, ...footer.props.style)
      : footer.props.style;

    expect(flattenedStyle.bottom).toBe(TAB_BAR_HEIGHT);
    expect(flattenedStyle.paddingBottom).toBe(12 + s(8));
    safeAreaInsetsMock.bottom = 0;
  });

  it('builds default values for reset-on-leave and clear sync', () => {
    const defaults = createCategoryFiltersDefaultInitialValues({
      category: 'Электроника',
      categoryPath: [{ id: 'electronics', title: 'Электроника' }],
      location: 'Ташкент',
      locationSearchRegionSlug: 'tashkent',
      locationCountryId: 'uz',
      locationDistrictId: 'tashkent',
      minPrice: '1',
      maxPrice: '2',
      condition: 'used',
      diagonal: ['21.5"'],
      processorManufacturers: ['cyrix'],
      processorModels: ['x2'],
      ratingFrom: '1',
      ratingTo: '2',
      exchangeEnabled: true,
      mapSource: 'webview',
      mapLat: '1',
      mapLng: '2',
      mapAddress: 'A',
      dynamicAttributes: { model: 'A54' },
    });

    expect(defaults).toEqual(
      expect.objectContaining({
        category: '',
        categoryPath: [],
        location: '',
        locationCountryId: '',
        locationDistrictId: '',
        minPrice: '',
        maxPrice: '',
        condition: 'any',
        diagonal: [],
        processorManufacturers: [],
        processorModels: [],
        mapSource: 'list',
        mapLat: '',
        mapLng: '',
        mapAddress: '',
        dynamicAttributes: {},
      })
    );
  });

  it('derives cityLabel from current draft address (stale initial location safe)', () => {
    const staleInitialLocation = 'Ташкент, Узбекистан';
    const currentDraftAddress = 'Самарканд, Узбекистан';

    expect(staleInitialLocation).not.toBe(currentDraftAddress);
    expect(deriveCityLabel(currentDraftAddress)).toBe('Самарканд');
  });
});
