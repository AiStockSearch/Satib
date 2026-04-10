import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useSearch } from '@/core/react/contexts/SearchContext';
import { s, vs } from '@/utils/scale';

import { FavoritesScreen } from './Favorites.connected';

function buildPaymos(count: number) {
  return Array.from({ length: count }).map((_, idx) => ({
    id: `pay-${idx + 1}`,
    label: `Listing №${idx + 1}`,
    meta: {
      price: 100000 + idx,
      currency: 'UZS',
      location: 'Tashkent',
      imageUri: `https://picsum.photos/seed/cosmos-fav-${idx + 1}/300/300`,
    },
  }));
}

type SeedScenario = {
  paymosCount?: number;
  pinFirst?: number;
  addSearches?: boolean;
  clearSearches?: boolean;
};

function ScenarioPanel() {
  const { state, actions } = useFamous();
  const { searchQueries, actions: searchActions } = useSearch();

  return (
    <View style={styles.panel}>
      <Typography variant='caption' weight='semibold'>
        Core probes: paymos={state.paymos.length}, pinned={state.pinnedPaymosIds.length}, searches=
        {searchQueries.length}
      </Typography>

      <View style={styles.row}>
        <Pressable
          style={styles.button}
          onPress={() => {
            actions.mergePaymos(buildPaymos(150));
            actions.mergePaymos([{ id: 'pay-151', label: 'Listing №151' }]);
          }}
        >
          <Typography variant='caption'>+150 paymos</Typography>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => {
            actions.togglePinnedPaymosId('pay-1');
            actions.togglePinnedPaymosId('pay-2');
          }}
        >
          <Typography variant='caption'>pin №1/№2</Typography>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Pressable
          style={styles.button}
          onPress={() => {
            searchActions.addSearchQuery('Аренда Ташкент');
            searchActions.addSearchQuery({
              query: 'Аренда Андижан',
              categoryPath: 'Долгосрочная аренда квартир / Квартиры / Недвижимость',
              sortLabel: 'Сначала дешевле',
              emailEnabled: true,
            });
          }}
        >
          <Typography variant='caption'>+searches</Typography>
        </Pressable>

        <Pressable style={styles.button} onPress={() => searchActions.clearSearchQueries()}>
          <Typography variant='caption'>clear searches</Typography>
        </Pressable>
      </View>
    </View>
  );
}

function SeedOnMount({ scenario }: { scenario: SeedScenario }) {
  const { actions } = useFamous();
  const { actions: searchActions } = useSearch();

  React.useEffect(() => {
    if (scenario.clearSearches) searchActions.clearSearchQueries();

    if (scenario.paymosCount && scenario.paymosCount > 0) {
      actions.mergePaymos(buildPaymos(scenario.paymosCount));
    }

    if (scenario.pinFirst && scenario.pinFirst > 0) {
      for (let i = 1; i <= scenario.pinFirst; i += 1) {
        actions.togglePinnedPaymosId(`pay-${i}`);
      }
    }

    if (scenario.addSearches) {
      searchActions.addSearchQuery('Аренда Ташкент');
      searchActions.addSearchQuery({
        query: 'Аренда Андижан',
        categoryPath: 'Долгосрочная аренда квартир / Квартиры / Недвижимость',
        sortLabel: 'Сначала дешевле',
        emailEnabled: true,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

function FavoritesIntegrationFixture({ scenario, showPanel }: { scenario: SeedScenario; showPanel?: boolean }) {
  return (
    <View style={styles.root}>
      <SeedOnMount scenario={scenario} />
      {showPanel ? <ScenarioPanel /> : null}
      <View style={styles.screenWrap}>
        <FavoritesScreen />
      </View>
    </View>
  );
}

export default {
  Empty: () => <FavoritesIntegrationFixture scenario={{ paymosCount: 0, pinFirst: 0, clearSearches: true }} />,
  PinnedTwo: () => <FavoritesIntegrationFixture scenario={{ paymosCount: 30, pinFirst: 2, clearSearches: true }} />,
  ManyPaymos_Stress150: () => <FavoritesIntegrationFixture scenario={{ paymosCount: 150, pinFirst: 0, clearSearches: true }} />,
  SavedSearchesTwo: () => <FavoritesIntegrationFixture scenario={{ paymosCount: 0, pinFirst: 0, addSearches: true }} />,
  Mixed_PinnedAndSearches: () => <FavoritesIntegrationFixture scenario={{ paymosCount: 60, pinFirst: 3, addSearches: true }} />,
  IntegrationFlowInteractivePanel: () => <FavoritesIntegrationFixture scenario={{}} showPanel />,
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  panel: {
    paddingHorizontal: s(12),
    paddingTop: vs(8),
    paddingBottom: vs(8),
    gap: vs(8),
  },
  row: {
    flexDirection: 'row',
    gap: s(8),
  },
  button: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'hsla(0, 0%, 0%, 0.2)',
    borderRadius: 8,
    paddingHorizontal: s(10),
    paddingVertical: vs(6),
  },
  screenWrap: {
    flex: 1,
  },
});

