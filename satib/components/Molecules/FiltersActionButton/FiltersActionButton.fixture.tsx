/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert, View } from 'react-native';

import { FiltersActionButton } from './FiltersActionButton';

export default {
  Default: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 16 }}>
        <FiltersActionButton label="Фильтры" activeCount={0} onPress={() => Alert.alert('FiltersActionButton', 'press')} />
      </View>
    </SafeAreaProvider>
  ),
  WithBadge: () => (
    <SafeAreaProvider>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 16 }}>
        <FiltersActionButton label="Фильтры" activeCount={3} onPress={() => Alert.alert('FiltersActionButton', 'press')} />
      </View>
    </SafeAreaProvider>
  ),
};

