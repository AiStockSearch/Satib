/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { BlocksSectionList } from './BlocksSectionList';

const L = appRestyleThemeLight.colors;

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: L.settingsScreenCanvas,
  },
  slot: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  slotText: {
    fontSize: 12,
    color: L.foregroundSubdued,
  },
  block: {
    marginHorizontal: 12,
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: L.settingsCardSurface,
    borderWidth: 1,
    borderColor: L.settingsRowSeparator,
  },
  blockText: {
    fontSize: 14,
    color: L.body,
  },
});

export default {
  Minimal: () => (
    <SafeAreaProvider>
      <View style={styles.page}>
        <BlocksSectionList
          testID="blocks-section-list"
          blocks={[
            { id: 'block-a', kind: 'a' },
            { id: 'block-b', kind: 'b' },
          ]}
          renderers={{
            a: () => (
              <View style={styles.block}>
                <Text style={styles.blockText}>Block A</Text>
              </View>
            ),
            b: () => (
              <View style={styles.block}>
                <Text style={styles.blockText}>Block B</Text>
              </View>
            ),
          }}
        />
      </View>
    </SafeAreaProvider>
  ),
  WithHeaderFooter: () => (
    <SafeAreaProvider>
      <View style={styles.page}>
        <BlocksSectionList
          testID="blocks-section-list"
          blocks={[
            { id: 'block-a', kind: 'a' },
            { id: 'block-b', kind: 'b' },
          ]}
          listHeader={
            <View style={styles.slot}>
              <Text style={styles.slotText}>Header slot</Text>
            </View>
          }
          listFooter={
            <View style={styles.slot}>
              <Text style={styles.slotText}>Footer slot</Text>
            </View>
          }
          renderers={{
            a: () => (
              <View style={styles.block}>
                <Text style={styles.blockText}>Block A</Text>
              </View>
            ),
            b: () => (
              <View style={styles.block}>
                <Text style={styles.blockText}>Block B</Text>
              </View>
            ),
          }}
        />
      </View>
    </SafeAreaProvider>
  ),
};

