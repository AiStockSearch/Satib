import React from 'react';
import { NativeFixtureLoader } from 'react-cosmos-native';

import { useFontLoader } from '@/hooks/useFontLoader';

import { AppWrapper } from './wrapper/AppWrapper';
import { moduleWrappers, rendererConfig } from './cosmos.imports';

export default function CosmosApp() {
  const { loaded, error } = useFontLoader();

  if (!loaded || error) return null;

  return (
    <AppWrapper>
          <NativeFixtureLoader rendererConfig={rendererConfig} moduleWrappers={moduleWrappers} />
    </AppWrapper>
  );
}
