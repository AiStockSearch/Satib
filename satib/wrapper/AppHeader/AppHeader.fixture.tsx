import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppHeader } from './AppHeader';
import { APP_HEADER_LISTING_DETAIL_TEST_IDS, APP_HEADER_SEARCH_TEST_IDS } from './appHeaderTestIds';

export default {
  Title: () => (
    <SafeAreaProvider>
      <AppHeader variant='light' title='Избранное' backgroundColor='transparent' />
    </SafeAreaProvider>
  ),
  WithBack: () => (
    <SafeAreaProvider>
      <AppHeader variant='light' title='Детали' backgroundColor='transparent' canGoBack onPressBack={() => undefined} />
    </SafeAreaProvider>
  ),
  /** Назад + центр заголовка + поделиться и избранное (как карточка объекта). */
  DetailShareFavorite: () => (
    <SafeAreaProvider>
      <AppHeader
        backgroundColor='transparent'
        variant='transparent'
        title='Объявление'
        testID={APP_HEADER_LISTING_DETAIL_TEST_IDS.root}
        canGoBack
        onPressBack={() => undefined}
        rightActions={[
          {
            key: 'share',
            testID: APP_HEADER_LISTING_DETAIL_TEST_IDS.actionShare,
            accessibilityLabel: 'Поделиться',
            icon: { ios: 'square.and.arrow.up', android: 'share', web: 'share' } as const,
            onPress: () => undefined,
          },
          {
            key: 'favorite',
            testID: APP_HEADER_LISTING_DETAIL_TEST_IDS.actionFavorite,
            accessibilityLabel: 'В избранное',
            icon: { ios: 'heart', android: 'favorite_border', web: 'favorite_border' } as const,
            onPress: () => undefined,
          },
        ]}
      />
    </SafeAreaProvider>
  ),
  WithActions: () => (
    <SafeAreaProvider>
      <AppHeader
        title='Главная'
        variant='light'
        goBack={true}
        rightActions={[
          {
            key: 'bell',
            accessibilityLabel: 'Уведомления',
            icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
            badge: 'dot',
            onPress: () => undefined,
          },
          {
            key: 'bookmark',
            accessibilityLabel: 'Сохранённое',
            icon: { ios: 'bookmark', android: 'bookmark', web: 'bookmark' } as const,
            onPress: () => undefined,
          },
        ]}
      />
    </SafeAreaProvider>
  ),
  /** Поиск + меню в поле; колокольчик на той же светло-серой плитке, что и бар (как в light header chrome). */
  Search: () => {
    const [q, setQ] = useState('');

    return (
      <SafeAreaProvider>
        <AppHeader
          mode='search'
          variant='light'
          title='Поиск'
          testID={APP_HEADER_SEARCH_TEST_IDS.root}
          searchQuery={q}
          onChangeSearchQuery={setQ}
          searchPlaceholder='Поиск...'
          searchInputTestID={APP_HEADER_SEARCH_TEST_IDS.searchInput}
          searchMenuButtonTestID={APP_HEADER_SEARCH_TEST_IDS.searchMenu}
          onPressSearchMenu={() => undefined}
          rightActions={[
            {
              key: 'bell',
              testID: APP_HEADER_SEARCH_TEST_IDS.actionNotifications,
              accessibilityLabel: 'Уведомления',
              icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
              badge: 'dot',
              onPress: () => undefined,
            },
          ]}
        />
      </SafeAreaProvider>
    );
  },
  /** Как макет: серый фон, белая кнопка назад, центр — «Продвижение». */
  ListingPromotion: () => (
    <SafeAreaProvider>
      <AppHeader
        variant='light'
        title='Продвижение'
        canGoBack
        onPressBack={() => undefined}
      />
    </SafeAreaProvider>
  ),
  Listing: () => (
    <SafeAreaProvider>
      <AppHeader
        variant='light'
        title='Мои объявления'
        canGoBack
        onPressBack={() => undefined}
        rightActions={[
          {
            key: 'filter',
            accessibilityLabel: 'Фильтры',
            icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' } as const,
            badge: 5,
            onPress: () => undefined,
          },
        ]}
      />
    </SafeAreaProvider>
  ),
};
