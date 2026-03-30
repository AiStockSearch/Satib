import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ResilientBlockShell } from './ResilientBlockShell';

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
      loaderColor='#999'
      status={{ isLoading: false, isError: false, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (renderContent)' />}
    />
  ),

  LoadingFixedHeight: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor='#999'
      loadingHeight={120}
      status={{ isLoading: true, isError: false, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by loading)' />}
    />
  ),

  EmptyHidden: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor='#999'
      emptyPolicy='hide'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by empty)' />}
      renderEmpty={() => <Card testID='rbs-empty' label='Empty (not visible, policy=hide)' />}
    />
  ),

  EmptyRendered: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor='#999'
      emptyPolicy='render'
      status={{ isLoading: false, isError: false, isEmpty: true }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by empty)' />}
      renderEmpty={() => <Card testID='rbs-empty' label='Empty (renderEmpty)' />}
    />
  ),

  ErrorHidden: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor='#999'
      errorPolicy='hide'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by error)' />}
      renderError={() => <Card testID='rbs-error' label='Error (not visible, policy=hide)' />}
    />
  ),

  ErrorRendered: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor='#999'
      errorPolicy='render'
      status={{ isLoading: false, isError: true, isEmpty: false }}
      renderContent={() => <Card testID='rbs-content' label='Content (hidden by error)' />}
      renderError={() => <Card testID='rbs-error' label='Error (renderError)' />}
    />
  ),

  ErrorRenderedFallbackToEmpty: () => (
    <ResilientBlockShell
      blockId='cosmos-rbs'
      loaderColor='#999'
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
    borderColor: '#E2E2E2',
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 12,
    marginTop: 12,
  },
  cardText: {
    fontSize: 14,
    color: '#1E1E1E',
  },
});

