/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';

import { ScreenOverlayState } from './ScreenOverlayState';

const copy = {
  emptyTitle: 'Пусто',
  emptySubtitle: 'Ничего не найдено',
  initialLoadingTitle: 'Загрузка...',
  initialLoadingSubtitle: 'Подготавливаем данные',
};

export default {
  Empty: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <ScreenOverlayState mode="empty" copy={copy} onRetry={() => undefined} children={null} />
      </View>
    </SafeAreaProvider>
  ),
  InitialLoading: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <ScreenOverlayState mode="initialLoading" copy={copy} children={null} />
      </View>
    </SafeAreaProvider>
  ),
  Refreshing: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <ScreenOverlayState mode="refreshing" copy={copy} children={null} />
      </View>
    </SafeAreaProvider>
  ),
};

