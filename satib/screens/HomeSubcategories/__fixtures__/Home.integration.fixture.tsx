import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import { HomeSubcategoriesView } from '../HomeSubcategories.screen';
import type { HomeViewModel, HomeViewProps } from '../HomeSubcategories.types';
import { HomeSubcategoriesAnimatedBlockController } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import type { HomeSubcategoriesAnimatedBlockControllerHandle } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

const L = appRestyleThemeLight.colors;

const homeCopyStub: HomeViewProps['copy'] = {
  initialLoadingTitle: 'Загрузка...',
  initialLoadingSubtitle: 'Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения',
  emptyTitle: 'Пока пусто',
  emptySubtitle: 'Попробуйте обновить или зайти позже — списки появятся здесь',
  recommendationsEmptyText: 'Пока нет рекомендаций',
  recommendationsEmptyDescription: 'Попробуйте обновить или зайти позже — рекомендации появятся здесь',
};

const homeHeaderRightActionsStub: AppHeaderAction[] = [
  {
    key: 'notifications',
    testID: 'home-notifications-button',
    accessibilityLabel: 'Уведомления',
    icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
    onPress: () => undefined,
    badge: 'dot',
  },
];

const subcategoriesFixtureDefaults: Pick<
  HomeViewProps,
  | 'subcategoriesSectionTitle'
  | 'subcategoriesToolbarCopy'
  | 'onPressSortToolbar'
  | 'onPressFiltersToolbar'
  | 'onPressShowOnMap'
  | 'sortToolbarActive'
> = {
  subcategoriesSectionTitle: 'Услуги',
  subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
  onPressSortToolbar: () => undefined,
  onPressFiltersToolbar: () => undefined,
  onPressShowOnMap: () => stubNavigate('CategoryFiltersMapPicker'),
  sortToolbarActive: false,
};

/** Минимальный vm для Cosmos / визуальной проверки композиции Home. */
export const homeIntegrationMinimalVm: HomeViewModel = {
  title: 'Главная',
  subtitle: 'Подзаголовок',
  categories: [{ id: 'c1', label: 'Категория', offer: { id: 'o1', title: 'Оффер', subtitle: 'описание', priceText: '' } }],
  accordionTitle: 'Популярное',
  accordionItems: [
    { id: 'a1', title: 'Карта 1', subtitle: 'текст', priceText: '' },
    { id: 'a2', title: 'Карта 2', subtitle: 'ещё', priceText: '' },
  ],
  featuredTitle: 'Для вас',
  featuredItems: [{ id: 'f1', title: 'Избранное', subtitle: 'подзаголовок', priceText: '' }],
  recommendationsTitle: 'Рекомендации',
  recommendationsItems: [{ id: 'r1', title: 'Реко 1', subtitle: 'р', priceText: '' }],
};

const baseStatus: HomeViewProps['status'] = {
  subcategories: { isLoading: false, isError: false, isEmpty: false },
  accordion: { isLoading: false, isError: false, isEmpty: false },
  featured: { isLoading: false, isError: false, isEmpty: false },
  recommendations: { isLoading: false, isError: false, isEmpty: false },
};

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>{children}</LinguiProvider>
      </AppRestyleProvider>
    </SafeAreaProvider>
  );
}

function stubNavigate(target: string) {
  Alert.alert('Home fixture', `Переход: ${target}`);
}

function stubBack() {
  Alert.alert('Home fixture', 'Back');
}

function StatefulLoadMoreDemo() {
  const [vm, setVm] = React.useState<HomeViewModel>(homeIntegrationMinimalVm);
  const [status, setStatus] = React.useState<HomeViewProps['status']>(baseStatus);
  const [searchQuery, setSearchQuery] = React.useState('');

  const onLoadMoreRecommendations = React.useCallback(() => {
    setStatus((s: HomeViewProps['status']) => ({
      ...s,
      recommendations: { ...s.recommendations, isLoading: true },
    }));

    setTimeout(() => {
      setVm((prev: HomeViewModel) => ({
        ...prev,
        recommendationsItems: [
          ...prev.recommendationsItems,
          {
            id: `r-${prev.recommendationsItems.length + 1}`,
            title: 'Новая рекомендация',
            subtitle: 'добавлено',
            priceText: '',
          },
        ],
      }));
      setStatus((s: HomeViewProps['status']) => ({
        ...s,
        recommendations: { ...s.recommendations, isLoading: false },
      }));
    }, 800);
  }, []);

  return (
    <HomeSubcategoriesView
      vm={vm}
      copy={homeCopyStub}
      headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
      {...subcategoriesFixtureDefaults}
      searchQuery={searchQuery}
      onChangeSearchQuery={setSearchQuery}
      status={status}
      onPressBack={stubBack}
      canLoadMoreRecommendations
      onLoadMoreRecommendations={onLoadMoreRecommendations}
      onRetryAll={() => Alert.alert('Home fixture', 'Retry all')}
      onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
      onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
      appHeaderRightActions={homeHeaderRightActionsStub}
    />
  );
}

const mkCategory = (n: number): HomeViewModel['categories'][number] => ({
  id: `cat-${n}`,
  label: `Категория ${n}`,
  offer: { id: `offer-${n}`, title: `Оффер ${n}`, subtitle: 'описание', priceText: '' },
});

const mkOfferItem = (n: number, overrides: Partial<HomeViewModel['recommendationsItems'][number]> = {}) => ({
  id: `it-${n}`,
  title: `Предложение ${n}`,
  subtitle: `Описание ${n}`,
  priceText: '',
  ...overrides,
});

function StatefulSubcategoriesHeightDemo() {
  const [autoPlay, setAutoPlay] = React.useState(false);
  const [autoSpeedMs, setAutoSpeedMs] = React.useState(900);
  const autoIndexRef = React.useRef(0);
  const ctrlRef = React.useRef<HomeSubcategoriesAnimatedBlockControllerHandle | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  const categoriesPool = React.useMemo(() => Array.from({ length: 12 }, (_, i) => mkCategory(i + 1)), []);

  const [vm, setVm] = React.useState<HomeViewModel>(() => ({
    ...homeIntegrationMinimalVm,
    categories: categoriesPool.slice(0, 3),
  }));

  const [subcategoriesStatus, setSubcategoriesStatus] = React.useState<HomeViewProps['status']['subcategories']>({
    isLoading: false,
    isError: false,
    isEmpty: false,
  });
  const status: HomeViewProps['status'] = React.useMemo(
    () => ({ ...baseStatus, subcategories: subcategoriesStatus }),
    [subcategoriesStatus]
  );

  const setScenario = React.useCallback(
    (next: { count: number; loading?: boolean; empty?: boolean; error?: boolean }) => {
      setAutoPlay(false);
      const visibleCount = Math.max(0, next.count);
      setVm((prev: HomeViewModel) => ({ ...prev, categories: categoriesPool.slice(0, visibleCount) }));
      setSubcategoriesStatus({
        isLoading: Boolean(next.loading),
        isEmpty: Boolean(next.empty),
        isError: Boolean(next.error),
      });

      ctrlRef.current?.setScenario({
        visibleCount,
        isLoading: Boolean(next.loading),
        isEmpty: Boolean(next.empty),
        isError: Boolean(next.error),
      });
    },
    [categoriesPool]
  );

  const applyScenarioSilent = React.useCallback(
    (next: { count: number; loading?: boolean; empty?: boolean; error?: boolean }) => {
      const visibleCount = Math.max(0, next.count);
      setVm((prev: HomeViewModel) => ({ ...prev, categories: categoriesPool.slice(0, visibleCount) }));
      setSubcategoriesStatus({
        isLoading: Boolean(next.loading),
        isEmpty: Boolean(next.empty),
        isError: Boolean(next.error),
      });
      ctrlRef.current?.setScenario({
        visibleCount,
        isLoading: Boolean(next.loading),
        isEmpty: Boolean(next.empty),
        isError: Boolean(next.error),
      });
    },
    [categoriesPool]
  );

  const autoScenarios = React.useMemo(
    () => [
      { count: 0, loading: true, empty: false, error: false }, // Loading
      { count: 2, loading: true, empty: false, error: false }, // Loading + 2
      { count: 1, loading: false, empty: false, error: false }, // 1
      { count: 2, loading: false, empty: false, error: false }, // 2
      { count: 3, loading: false, empty: false, error: false }, // 3
      { count: 7, loading: false, empty: false, error: false }, // 7
      { count: 0, loading: false, empty: true, error: false }, // Empty(0)
      { count: 0, loading: false, empty: false, error: true }, // Error
    ],
    []
  );

  React.useEffect(() => {
    if (!autoPlay) return;

    // Начинаем прогон с первого сценария сразу.
    applyScenarioSilent(autoScenarios[autoIndexRef.current % autoScenarios.length] ?? autoScenarios[0]);

    const id = setInterval(() => {
      autoIndexRef.current = (autoIndexRef.current + 1) % autoScenarios.length;
      applyScenarioSilent(autoScenarios[autoIndexRef.current] ?? autoScenarios[0]);
    }, Math.max(250, autoSpeedMs));

    return () => clearInterval(id);
  }, [autoPlay, autoSpeedMs, autoScenarios, applyScenarioSilent]);

  return (
    <View style={styles.debugWrap}>
      <View style={styles.debugButtonsRow}>
        <Pressable
          onPress={() => setAutoPlay((v) => !v)}
          style={[styles.debugButton, autoPlay ? styles.debugButtonActive : undefined]}
        >
          <Text style={[styles.debugButtonText, autoPlay ? styles.debugButtonTextActive : undefined]}>
            {autoPlay ? 'Stop' : 'Auto'}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setAutoSpeedMs(600)}
          style={[styles.debugButton, autoSpeedMs === 600 ? styles.debugButtonActive : undefined]}
        >
          <Text style={[styles.debugButtonText, autoSpeedMs === 600 ? styles.debugButtonTextActive : undefined]}>0.6s</Text>
        </Pressable>
        <Pressable
          onPress={() => setAutoSpeedMs(900)}
          style={[styles.debugButton, autoSpeedMs === 900 ? styles.debugButtonActive : undefined]}
        >
          <Text style={[styles.debugButtonText, autoSpeedMs === 900 ? styles.debugButtonTextActive : undefined]}>0.9s</Text>
        </Pressable>
        <Pressable
          onPress={() => setAutoSpeedMs(1200)}
          style={[styles.debugButton, autoSpeedMs === 1200 ? styles.debugButtonActive : undefined]}
        >
          <Text style={[styles.debugButtonText, autoSpeedMs === 1200 ? styles.debugButtonTextActive : undefined]}>1.2s</Text>
        </Pressable>

        <Pressable
          onPress={() => setScenario({ count: 0, loading: true, empty: false, error: false })}
          style={styles.debugButton}
        >
          <Text style={styles.debugButtonText}>Loading</Text>
        </Pressable>
        <Pressable
          onPress={() => setScenario({ count: 2, loading: true, empty: false, error: false })}
          style={styles.debugButton}
        >
          <Text style={styles.debugButtonText}>Loading + 2</Text>
        </Pressable>
        <Pressable
          onPress={() => setScenario({ count: 0, loading: false, empty: true, error: false })}
          style={styles.debugButton}
        >
          <Text style={styles.debugButtonText}>Empty(0)</Text>
        </Pressable>
        <Pressable
          onPress={() => setScenario({ count: 0, loading: false, empty: false, error: true })}
          style={styles.debugButton}
        >
          <Text style={styles.debugButtonText}>Error</Text>
        </Pressable>
      </View>

      <View style={styles.debugButtonsRow}>
        <Pressable onPress={() => setScenario({ count: 1, loading: false, empty: false, error: false })} style={styles.debugButton}>
          <Text style={styles.debugButtonText}>1</Text>
        </Pressable>
        <Pressable onPress={() => setScenario({ count: 2, loading: false, empty: false, error: false })} style={styles.debugButton}>
          <Text style={styles.debugButtonText}>2</Text>
        </Pressable>
        <Pressable onPress={() => setScenario({ count: 3, loading: false, empty: false, error: false })} style={styles.debugButton}>
          <Text style={styles.debugButtonText}>3</Text>
        </Pressable>
        <Pressable onPress={() => setScenario({ count: 7, loading: false, empty: false, error: false })} style={styles.debugButton}>
          <Text style={styles.debugButtonText}>7</Text>
        </Pressable>
      </View>

      <Text style={styles.debugHint}>
        Сценарии: Loading → высота 2 рядов; 1–2 → 1 ряд; 3+ → 2 ряда; Empty/Error → схлопывание в 0.
      </Text>

      <View style={styles.debugPreviewWrap}>
        <Text style={styles.debugPreviewTitle}>Preview: Subcategories block only</Text>
        <HomeSubcategoriesAnimatedBlockController
          ref={ctrlRef}
          categories={categoriesPool}
          loaderColor={L.figmaTextTertiary}
          onPressCategory={() => undefined}
          initialVisibleCount={vm.categories.length}
          initialStatus={subcategoriesStatus}
        />
      </View>

      <HomeSubcategoriesView
        vm={vm}
        copy={homeCopyStub}
        headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
        {...subcategoriesFixtureDefaults}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        status={status}
        onPressBack={stubBack}
        onRetryAll={() => Alert.alert('Home fixture', 'Retry all')}
        onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
        onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
        appHeaderRightActions={homeHeaderRightActionsStub}
      />
    </View>
  );
}

export default {
  MinimalView: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={homeIntegrationMinimalVm}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={baseStatus}
          onPressBack={stubBack}
          onRetryAll={() => Alert.alert('Home fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },
  FullscreenInitialLoading: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={homeIntegrationMinimalVm}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={baseStatus}
          onPressBack={stubBack}
          isInitialLoading
          onRetryAll={() => Alert.alert('Home fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },
  FullscreenRefreshingOverlay: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={homeIntegrationMinimalVm}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={baseStatus}
          onPressBack={stubBack}
          isRefreshing
          onRetryAll={() => Alert.alert('Home fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },
  GlobalEmptyState: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={homeIntegrationMinimalVm}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={{
            subcategories: { isLoading: false, isError: false, isEmpty: true },
            accordion: { isLoading: false, isError: false, isEmpty: true },
            featured: { isLoading: false, isError: false, isEmpty: true },
            recommendations: { isLoading: false, isError: false, isEmpty: true },
          }}
          onPressBack={stubBack}
          isAllEmpty
          onRetryAll={() => Alert.alert('Home fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },
  WithLoadMoreAndAddingItems: () => (
    <WithProviders>
      <StatefulLoadMoreDemo />
    </WithProviders>
  ),
  SubcategoriesHeightDebug: () => (
    <WithProviders>
      <StatefulSubcategoriesHeightDemo />
    </WithProviders>
  ),

  MixedStates_SubcategoriesError_RecommendationsLoading: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={{
            ...homeIntegrationMinimalVm,
            categories: [mkCategory(1), mkCategory(2), mkCategory(3)],
            recommendationsItems: homeIntegrationMinimalVm.recommendationsItems,
          }}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={{
            subcategories: { isLoading: false, isError: true, isEmpty: false },
            accordion: { isLoading: false, isError: false, isEmpty: false },
            featured: { isLoading: false, isError: false, isEmpty: false },
            recommendations: { isLoading: true, isError: false, isEmpty: false },
          }}
          onPressBack={stubBack}
          onRetryAll={() => Alert.alert('HomeSubcategories fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },

  SearchActive_NoResults_AllEmpty: () => {
    const [searchQuery, setSearchQuery] = React.useState('Очень длинный поисковый запрос, который может ломать верстку');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={{
            ...homeIntegrationMinimalVm,
            categories: [],
            accordionItems: [],
            featuredItems: [],
            recommendationsItems: [],
          }}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={{
            subcategories: { isLoading: false, isError: false, isEmpty: true },
            accordion: { isLoading: false, isError: false, isEmpty: true },
            featured: { isLoading: false, isError: false, isEmpty: true },
            recommendations: { isLoading: false, isError: false, isEmpty: true },
          }}
          onPressBack={stubBack}
          isAllEmpty
          onRetryAll={() => Alert.alert('HomeSubcategories fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },

  LongTitles_LongSubtitles: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={{
            ...homeIntegrationMinimalVm,
            title: 'Главная — очень длинный заголовок экрана, чтобы проверить перенос и обрезку в AppHeader',
            subtitle:
              'Очень длинный подзаголовок, который должен либо переноситься корректно, либо не ломать вертикальный ритм и отступы.',
            categories: [
              {
                id: 'c-long-1',
                label: 'Категория с очень-очень длинным названием для проверки обрезки/переноса',
                offer: mkOfferItem(1, {
                  title: 'Очень длинное название предложения, которое должно корректно ужиматься в карточке без налезания на цену',
                  subtitle:
                    'Длинное описание, в котором есть цифры 1234567890 и спецсимволы — чтобы проверить перенос и ширину.',
                }),
              },
            ],
            accordionItems: [
              mkOfferItem(2, {
                title: 'Аккордеон: длинный заголовок карточки в две-три строки и ещё немного текста',
                subtitle: 'Аккордеон: длинный subtitle, который может быть на 2 строки и больше',
              }),
            ],
            featuredItems: [
              mkOfferItem(3, {
                title: 'Featured: очень длинное название',
                subtitle: 'Featured: очень длинный subtitle',
              }),
            ],
            recommendationsItems: [
              mkOfferItem(4, {
                title: 'Рекомендации: очень длинное название предложения для проверки grid layout',
                subtitle:
                  'Рекомендации: длинный subtitle + город/район/улица могут быть длинными и ломать строку',
              }),
            ],
          }}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={baseStatus}
          onPressBack={stubBack}
          onRetryAll={() => Alert.alert('HomeSubcategories fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },

  ManyItems_StressGridAndLists: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    const manyRecommendations = React.useMemo(() => Array.from({ length: 36 }, (_, i) => mkOfferItem(i + 1)), []);
    const manyAccordion = React.useMemo(() => Array.from({ length: 12 }, (_, i) => mkOfferItem(200 + i)), []);
    return (
      <WithProviders>
        <HomeSubcategoriesView
          vm={{
            ...homeIntegrationMinimalVm,
            categories: React.useMemo(() => Array.from({ length: 12 }, (_, i) => mkCategory(i + 1)), []),
            accordionItems: manyAccordion,
            featuredItems: Array.from({ length: 10 }, (_, i) => mkOfferItem(500 + i)),
            recommendationsItems: manyRecommendations,
          }}
          copy={homeCopyStub}
          headerCopy={{ searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' }}
          {...subcategoriesFixtureDefaults}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          status={baseStatus}
          onPressBack={stubBack}
          canLoadMoreRecommendations
          onLoadMoreRecommendations={() => Alert.alert('HomeSubcategories fixture', 'Load more (stub)')}
          onRetryAll={() => Alert.alert('HomeSubcategories fixture', 'Retry all')}
          onPressItem={(item) => stubNavigate(`offer:${item.id}`)}
          onPressCategory={(category) => stubNavigate(`category:${category.id}`)}
          appHeaderRightActions={homeHeaderRightActionsStub}
        />
      </WithProviders>
    );
  },
};

const styles = StyleSheet.create({
  debugWrap: {
    flex: 1,
  },
  debugButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  debugButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: L.settingsCardBorder,
    backgroundColor: L.notificationFeedTrayNeutral,
  },
  debugButtonActive: {
    backgroundColor: L.listingDetailsQuickChipBg,
    borderColor: L.listingDetailsQuickChipBg,
  },
  debugButtonText: {
    fontSize: 12,
    color: L.notificationTitle,
  },
  debugButtonTextActive: {
    color: L.listingDetailsQuickChipLabel,
  },
  debugHint: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
    fontSize: 12,
    color: L.notificationMeta,
  },
  debugPreviewWrap: {
    marginHorizontal: 12,
    marginTop: 10,
    marginBottom: 6,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: L.settingsRowSeparator,
    backgroundColor: L.notificationCardSurface,
  },
  debugPreviewTitle: {
    fontSize: 12,
    color: L.notificationMeta,
    marginBottom: 6,
  },
});

