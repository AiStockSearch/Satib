import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NativeFixtureLoader } from 'react-cosmos-native';
import { StyleSheet, View } from 'react-native';

import { useFontLoader } from '@/hooks/useFontLoader';

import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { moduleWrappers, rendererConfig } from './cosmos.imports';
import { AppWrapper } from './wrapper/AppWrapper';

type CosmosFixtureStackParamList = {
  CosmosFixture: undefined;
  Policy: undefined;
};

const Stack = createNativeStackNavigator<CosmosFixtureStackParamList>();

function CosmosFixtureHost() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.fixtureHost,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <NativeFixtureLoader rendererConfig={rendererConfig} moduleWrappers={moduleWrappers} />
    </View>
  );
}

function CosmosPolicyPlaceholder() {
  return <View />;
}

export default function CosmosApp() {
  const { loaded, error } = useFontLoader();

  if (!loaded || error) return null;

  return (
    <SafeAreaProvider>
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
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fixtureHost: {
    flex: 1,
  },
});
