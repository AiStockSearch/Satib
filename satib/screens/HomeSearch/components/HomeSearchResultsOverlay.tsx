import React from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { WrapperOverlayScreenState } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { resolveOverlayMode, type OverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/resolveOverlayMode';
import { colors as colorsConstants } from '@/constants/Colors';
import type { HomeSearchCopy } from '../HomeSearch.types';
import { ms, s, vs } from '@/utils/scale';

type HomeSearchResultsOverlayProps = {
  copy: HomeSearchCopy;
  isInitialState: boolean;
  isSearchPending: boolean;
  hasCompletedSearchCycle: boolean;
  itemsCount: number;
  children: React.ReactNode;
};

function resolveSearchOverlayMode(input: {
  isInitialState: boolean;
  isSearchPending: boolean;
  hasCompletedSearchCycle: boolean;
  itemsCount: number;
}): OverlayMode {
  const { isInitialState, isSearchPending, hasCompletedSearchCycle, itemsCount } = input;
  const hasData = itemsCount > 0;
  const isExplicitEmpty = (isInitialState || hasCompletedSearchCycle) && !isSearchPending && !hasData;
  return resolveOverlayMode({
    hasData,
    isInitialLoading: !isInitialState && isSearchPending,
    isRefreshing: false,
    isError: false,
    isEmpty: isExplicitEmpty,
  });
}

export function HomeSearchResultsOverlay({
  copy,
  isInitialState,
  isSearchPending,
  hasCompletedSearchCycle,
  itemsCount,
  children,
}: HomeSearchResultsOverlayProps) {
  const mode = resolveSearchOverlayMode({
    isInitialState,
    isSearchPending,
    hasCompletedSearchCycle,
    itemsCount,
  });

  const emptyNode = (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.centered}>
      <View style={styles.centered} testID={isInitialState ? 'home-search-initial-empty' : 'home-search-results-empty'}>
        <Typography variant='title' weight='semibold' style={styles.emptyTitle}>
          {isInitialState ? copy.initialEmptyTitle : copy.emptyResultsTitle}
        </Typography>
        <Typography weight='regular' style={styles.emptySubtitle}>
          {isInitialState ? copy.initialEmptySubtitle : copy.emptyResultsSubtitle}
        </Typography>
      </View>
    </KeyboardAvoidingView>
  );

  return (
    <WrapperOverlayScreenState
      mode={mode}
      title={{
        initialLoading: { title: copy.initialEmptyTitle, subtitle: copy.initialEmptySubtitle },
        error: { title: copy.emptyResultsTitle, subtitle: copy.emptyResultsSubtitle },
        empty: { title: copy.emptyResultsTitle, subtitle: copy.emptyResultsSubtitle },
      }}
      withErrorBoundary
      renderers={{
        loading: (
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.centered}
          >
            <View style={styles.centered} testID='home-search-results-loading'>
              <ActivityIndicator size='small' color={colorsConstants.mainColor.text} />
            </View>
          </KeyboardAvoidingView>
        ),
        empty: emptyNode,
      }}
    >
      {children}
    </WrapperOverlayScreenState>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(28),
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: vs(8),
    lineHeight: vs(24),
    fontSize: ms(18),
    color: colorsConstants.mainColor.text,
  },
  emptySubtitle: {
    textAlign: 'center',
    marginTop: vs(8),
    lineHeight: vs(16),
    fontSize: ms(14),
    color: colorsConstants.mainColor.text,
  },
});
