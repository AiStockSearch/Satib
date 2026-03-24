import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { NativeFixtureLoader } from 'react-cosmos-native';

import { useFontLoader } from '@/hooks/useFontLoader';

import { AppWrapper } from './wrapper/AppWrapper';
import { moduleWrappers, rendererConfig } from './cosmos.imports';

type CosmosFixtureStackParamList = {
  CosmosFixture: undefined;
  Policy: undefined;
};

const Stack = createNativeStackNavigator<CosmosFixtureStackParamList>();

function CosmosFixtureHost() {
  return <NativeFixtureLoader rendererConfig={rendererConfig} moduleWrappers={moduleWrappers} />;
}

function CosmosPolicyPlaceholder() {
  return <View />;
}

export default function CosmosApp() {
  const { loaded, error } = useFontLoader();

  if (!loaded || error) return null;

  return (
    <AppWrapper disableCoreProvider restyleScheme='light'>
      {/*
        LegalFooter и другие блоки вызывают useNavigation().
        Без NavigationContainer Cosmos падает при рендере фикстур с футером.
      */}
      <NavigationContainer>
        <Stack.Navigator initialRouteName='CosmosFixture' screenOptions={{ headerShown: false }}>
          <Stack.Screen name='CosmosFixture' component={CosmosFixtureHost} />
          <Stack.Screen name='Policy' component={CosmosPolicyPlaceholder} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppWrapper>
  );
}
