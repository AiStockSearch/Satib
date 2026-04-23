/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';

import { WrapperOverlayScreenState } from './wrapper/WrapperOverlayScreenState';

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
        <WrapperOverlayScreenState
          mode='empty'
          title={{
            initialLoading: {
              title: copy.initialLoadingTitle,
              subtitle: copy.initialLoadingSubtitle,
            },
            error: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
            empty: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
          }}
          children={null}
        />
      </View>
    </SafeAreaProvider>
  ),
  InitialLoading: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <WrapperOverlayScreenState
          mode='initialLoading'
          title={{
            initialLoading: {
              title: copy.initialLoadingTitle,
              subtitle: copy.initialLoadingSubtitle,
            },
            error: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
            empty: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
          }}
          children={null}
        />
      </View>
    </SafeAreaProvider>
  ),
  Refreshing: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <WrapperOverlayScreenState
          mode='refreshing'
          title={{
            initialLoading: {
              title: copy.initialLoadingTitle,
              subtitle: copy.initialLoadingSubtitle,
            },
            error: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
            empty: {
              title: copy.emptyTitle,
              subtitle: copy.emptySubtitle,
            },
          }}
          children={null}
        />
      </View>
    </SafeAreaProvider>
  ),
};
