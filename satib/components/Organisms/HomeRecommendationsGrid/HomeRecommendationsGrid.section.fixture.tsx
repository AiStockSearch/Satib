import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { ResilientBlockShell } from '@/components/Organisms/ResilientBlockShell';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { HomeRecommendationsGrid } from './HomeRecommendationsGrid';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from './homeRecommendationsGrid.constants';

const L = appRestyleThemeLight.colors;

const items: HomeSectionItem[] = [
  { id: 'r1', title: 'Рекомендация 1', subtitle: 'Описание', priceText: '' },
  { id: 'r2', title: 'Рекомендация 2', subtitle: 'Текст', priceText: '', badge: 'Топ' },
];

function InlineState({ label, testID }: { label: string; testID: string }) {
  return (
    <View style={styles.stateCard} testID={testID}>
      <Text style={styles.stateText}>{label}</Text>
    </View>
  );
}

export default {
  Content: () => (
    <ResilientBlockShell
      blockId='home-block-recommendations'
      loaderColor={L.figmaTextTertiary}
      status={{ isLoading: false, isError: false, isEmpty: false }}
      loadingMinHeight={HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT}
      renderContent={() => (
        <HomeRecommendationsGrid title='Рекомендации' items={items} onPressItem={() => undefined} />
      )}
      renderEmpty={() => <InlineState testID='reco-empty' label='recommendations: empty (hidden)' />}
      renderError={() => <InlineState testID='reco-error' label='recommendations: error (hidden)' />}

    />
  ),

  InitialLoadingEmptyItems: () => (
    <ResilientBlockShell
      blockId='home-block-recommendations'
      loaderColor={L.figmaTextTertiary}
      status={{ isLoading: true, isError: false, isEmpty: false }}
      loadingMinHeight={HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT}
      renderContent={() => (
        <HomeRecommendationsGrid title='Рекомендации' items={[]} onPressItem={() => undefined} />
      )}
      renderEmpty={() => <InlineState testID='reco-empty' label='recommendations: empty (hidden)' />}
      renderError={() => <InlineState testID='reco-error' label='recommendations: error (hidden)' />}
    />
  ),

  EmptySilent: () => (
    <ResilientBlockShell
      blockId='home-block-recommendations'
      loaderColor={L.figmaTextTertiary}
      emptyPolicy='hide'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      loadingMinHeight={HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT}
      renderContent={() => (
        <HomeRecommendationsGrid title='Рекомендации' items={[]} onPressItem={() => undefined} />
      )}
      renderEmpty={() => <InlineState testID='reco-empty' label='recommendations: empty (hidden)' />}
    />
  ),

  ErrorSilent: () => (
    <ResilientBlockShell
      blockId='home-block-recommendations'
      loaderColor={L.figmaTextTertiary}
      errorPolicy='hide'
      loadingMinHeight={HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT}
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => (
        <HomeRecommendationsGrid title='Рекомендации' items={items} onPressItem={() => undefined} />
      )}
      renderError={() => <InlineState testID='reco-error' label='recommendations: error (hidden)' />}
    />
  ),

  EmptyRendered: () => (
    <ResilientBlockShell
      blockId='home-block-recommendations'
      loaderColor={L.figmaTextTertiary}
      emptyPolicy='render'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => (
        <HomeRecommendationsGrid title='Рекомендации' items={[]} onPressItem={() => undefined} />
      )}
      renderEmpty={() => <InlineState testID='reco-empty' label='recommendations: empty (rendered)' />}
    />
  ),

  ErrorRendered: () => (
    <ResilientBlockShell
      blockId='home-block-recommendations'
      loaderColor={L.figmaTextTertiary}
      errorPolicy='render'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => (
        <HomeRecommendationsGrid title='Рекомендации' items={items} onPressItem={() => undefined} />
      )}
      renderError={() => <InlineState testID='reco-error' label='recommendations: error (rendered)' />}
    />
  ),
};

const styles = StyleSheet.create({
  stateCard: {
    margin: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: L.settingsCardBorder,
    backgroundColor: L.notificationFeedTrayNeutral,
  },
  stateText: {
    fontSize: 13,
    color: L.notificationTitle,
  },
});

