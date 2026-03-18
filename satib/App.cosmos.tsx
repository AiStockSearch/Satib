import React from 'react';
import { NativeFixtureLoader } from 'react-cosmos-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { moduleWrappers, rendererConfig } from './cosmos.imports';

export default function CosmosApp() {
  return (
    <SafeAreaProvider>
      <NativeFixtureLoader rendererConfig={rendererConfig} moduleWrappers={moduleWrappers} />
    </SafeAreaProvider>
  );
}
