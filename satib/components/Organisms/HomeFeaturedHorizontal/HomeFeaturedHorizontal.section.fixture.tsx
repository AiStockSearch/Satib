import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { HomeSectionItem } from '@/screens/Home/Home.types';
import { ResilientBlockShell } from '@/components/Organisms/ResilientBlockShell';

import { HomeFeaturedHorizontal } from './HomeFeaturedHorizontal';
import { vs } from '@/utils/scale';
import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

const L = appRestyleThemeLight.colors;
const LOADER = L.chatAvatarGlyphMuted;

const sampleItems: HomeSectionItem[] = [
  { id: 'f1', title: 'Избранное 1', subtitle: 'Короткое описание', priceText: '' },
  { id: 'f2', title: 'Избранное 2', subtitle: 'Ещё один оффер', badge: 'Топ', priceText: '' },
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
      blockId='home-block-featured'
      loaderColor={LOADER}
      loadingMinHeight={vs(HOME_OFFER_CARD_FEATURED_DESIGN_H)}
      status={{ isLoading: false, isError: false, isEmpty: false }}
      renderContent={() => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />}
    />
  ),

  Loading: () => (
    <ResilientBlockShell
      blockId='home-block-featured'
      loaderColor={LOADER}
      loadingMinHeight={vs(HOME_OFFER_CARD_FEATURED_DESIGN_H)}
      status={{ isLoading: true, isError: false, isEmpty: false }}
      renderContent={() => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />}
    />
  ),

  EmptySilent: () => (
    <ResilientBlockShell
      blockId='home-block-featured'
      loaderColor={LOADER}
      emptyPolicy='hide'
      loadingMinHeight={vs(HOME_OFFER_CARD_FEATURED_DESIGN_H)}
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />}
      renderEmpty={() => <InlineState testID='featured-empty' label='featured: empty (hidden)' />}
    />
  ),

  ErrorSilent: () => (
    <ResilientBlockShell
      blockId='home-block-featured'
      loaderColor={LOADER}
      errorPolicy='hide'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />}
      renderError={() => <InlineState testID='featured-error' label='featured: error (hidden)' />}
    />
  ),

  EmptyRendered: () => (
    <ResilientBlockShell
      blockId='home-block-featured'
      loaderColor={LOADER}
      emptyPolicy='render'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />}
      renderEmpty={() => <InlineState testID='featured-empty' label='featured: empty (rendered)' />}
    />
  ),

  ErrorRendered: () => (
    <ResilientBlockShell
      blockId='home-block-featured'
      loaderColor={LOADER}
      errorPolicy='render'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <HomeFeaturedHorizontal items={sampleItems} onPressItem={() => undefined} />}
      renderError={() => <InlineState testID='featured-error' label='featured: error (rendered)' />}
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
    borderColor: L.settingsRowSeparator,
    backgroundColor: L.walletTopUpBonusHintBg,
  },
  stateText: {
    fontSize: 13,
    color: L.body,
  },
});

