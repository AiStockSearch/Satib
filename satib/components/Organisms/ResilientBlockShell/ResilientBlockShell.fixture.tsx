import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { ResilientBlockShell } from './ResilientBlockShell';

const L = appRestyleThemeLight.colors;
const LOADER = L.chatAvatarGlyphMuted;

function Card({ label, testID }: { label: string; testID: string }) {
  return (
    <View style={styles.card} testID={testID}>
      <Text style={styles.cardText}>{label}</Text>
    </View>
  );
}

export default {
  Content: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      status={{ isLoading: false, isError: false, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (renderContent)' />}
    />
  ),

  LoadingFixedHeight: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      loadingHeight={120}
      status={{ isLoading: true, isError: false, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by loading)' />}
    />
  ),

  EmptyHidden: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      emptyPolicy='hide'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by empty)' />}
      renderEmpty={() => <Card testID='rbs-empty' label='Empty (not visible, policy=hide)' />}
    />
  ),

  EmptyRendered: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      emptyPolicy='render'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by empty)' />}
      renderEmpty={() => <Card testID='rbs-empty' label='Empty (renderEmpty)' />}
    />
  ),

  ErrorHidden: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      errorPolicy='hide'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by error)' />}
      renderError={() => <Card testID='rbs-error' label='Error (not visible, policy=hide)' />}
    />
  ),

  ErrorRendered: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      errorPolicy='render'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by error)' />}
      renderError={() => <Card testID='rbs-error' label='Error (renderError)' />}
    />
  ),

  ErrorRenderedFallbackToEmpty: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor={LOADER}
      errorPolicy='render'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by error)' />}
      renderEmpty={() => <Card testID='rbs-empty' label='Fallback (renderEmpty used for error)' />}
    />
  ),
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: L.settingsRowSeparator,
    backgroundColor: L.walletTopUpBonusHintBg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 12,
    marginTop: 12,
  },
  cardText: {
    fontSize: 14,
    color: L.body,
  },
});

