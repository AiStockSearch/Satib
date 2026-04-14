import {
  CommonActions,
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { useChatsTabUnreadIndicator } from '@/api/chats';
import { AppBottomTabs } from '@/components/AppBottomTabs';
import { useColorScheme } from '@/components/useColorScheme';
import { useAuth } from '@/navigation/auth/AuthContext';
import { ModalScreen } from '@/screens/ModalScreen';

import { AppNavigator } from './AppNavigator';
import { AuthNavigator } from './AuthNavigator';
import { appBottomTabsRef } from '../components/AppBottomTabs/bottomTabsRef';
import { createStackNavigator } from '@react-navigation/stack';
import type { RootStackParamList } from './types';
import { rootNavigationRef } from './navigationRef';
import { APP_ROUTER } from '@/constants/ROUTER';
import { trackCtaPress, trackTabLongPress, trackTabPress } from '@/utils/bottomTabsAnalytics';
import { uiEventBus } from '@/core/events';
import type { AppRestyleTheme } from '@/theme';
import { runtimeSafeScreenDefaults, withRuntimeSafeScreen } from '@/core/runtime';

const RootStack = createStackNavigator<RootStackParamList>();
const makeSafeScreen = <P,>(screen: ComponentType<P>, screenName: string): ComponentType<P> =>
  withRuntimeSafeScreen(screen, {
    ...runtimeSafeScreenDefaults,
    screenName,
  });
const SafeAppNavigator = makeSafeScreen(AppNavigator, 'AppNavigator');
const SafeAuthNavigator = makeSafeScreen(AuthNavigator, 'AuthNavigator');
const SafeModalScreen = makeSafeScreen(ModalScreen, 'Modal');

function getActiveAppTabFromRootState(): 'Home' | 'Favorites' | 'Chats' | 'Profile' {
  if (!rootNavigationRef.isReady()) return APP_ROUTER.Home;
  const rootState = rootNavigationRef.getRootState();
  const appRoute = rootState.routes.find((r) => r.name === 'App');
  const nestedState = appRoute?.state as
    | { index?: number; routes?: Array<{ name: string }> }
    | undefined;
  const nestedActive = nestedState?.routes?.[nestedState.index ?? 0]?.name;
  return nestedActive === 'Favorites' || nestedActive === 'Chats' || nestedActive === 'Profile'
    ? nestedActive
    : APP_ROUTER.Home;
}

export function RootNavigator() {
  const colorScheme = useColorScheme();
  const { colors } = useTheme<AppRestyleTheme>();
  const rootSurfaceStyle = useMemo(
    () => [styles.root, { backgroundColor: colors.backgroundRegular }],
    [colors.backgroundRegular],
  );
  const { isSignedIn, isAuthResolved } = useAuth();
  const unreadChats = useChatsTabUnreadIndicator(isSignedIn);
  const [, forceRerender] = useState(0);

  const handleStateChange = useCallback(() => {
    forceRerender((x) => x + 1);
  }, []);

  useEffect(() => {
    const unsubHide = uiEventBus.on('ui:bottom-tabs:hide', () => {
      appBottomTabsRef.current?.setVisible(false);
    });
    const unsubShow = uiEventBus.on('ui:bottom-tabs:show', () => {
      appBottomTabsRef.current?.setVisible(true);
    });

    return () => {
      unsubHide();
      unsubShow();
    };
  }, []);

  if (!isAuthResolved) {
    return <View style={rootSurfaceStyle} />;
  }

  return (
    <View style={rootSurfaceStyle}>
      <NavigationContainer
        ref={rootNavigationRef}
        theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
        onStateChange={handleStateChange}
      >
        <RootStack.Navigator>
          {isSignedIn ? (
            <RootStack.Screen
              name='App'
              component={SafeAppNavigator}
              options={{ headerShown: false }}
            />
          ) : (
            <RootStack.Screen
              name='Auth'
              component={SafeAuthNavigator}
              options={{ headerShown: false }}
            />
          )}

          <RootStack.Screen
            name='Modal'
            component={SafeModalScreen}
            options={{ presentation: 'modal', headerShown: false }}
          />
        </RootStack.Navigator>
      </NavigationContainer>

      {/* {isSignedIn ? (
        <AppBottomTabs
          ref={appBottomTabsRef}
          activeTab={getActiveAppTabFromRootState()}
          unreadChats={unreadChats}
          onCtaPress={() => {
            if (!rootNavigationRef.isReady()) return;
            trackCtaPress();
            rootNavigationRef.dispatch(
              CommonActions.navigate('App', {
                screen: APP_ROUTER.CreateListing,
              })
            );
          }}
          onTabPress={(tab) => {
            if (!rootNavigationRef.isReady()) return;
            trackTabPress(tab);
            // По требованию: повторный тап по активному табу → "переходим на данный стак" (reset к корню).
            rootNavigationRef.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: 'App',
                    state: {
                      index: 0,
                      routes: [{ name: tab }],
                    },
                  },
                ],
              })
            );
          }}
          onTabLongPress={(tab) => {
            if (!rootNavigationRef.isReady()) return;
            trackTabLongPress(tab);
          }}
        />
      ) : null} */}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
