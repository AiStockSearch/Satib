/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';

import { BlocksSectionList } from './BlocksSectionList';

type Kind = 'a' | 'b';

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  slot: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  slotText: {
    fontSize: 12,
    color: '#666',
  },
  block: {
    marginHorizontal: 12,
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6E6',
  },
  blockText: {
    fontSize: 14,
    color: '#111',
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

