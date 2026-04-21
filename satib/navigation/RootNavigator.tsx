import {
  CommonActions,
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { ms } from '@/utils/scale';
import { useChatsTabUnreadIndicator } from '@/api/chats';
import { AppBottomTabs } from '@/components/AppBottomTabs';
import { useColorScheme } from '@/components/useColorScheme';
import { useAuth } from '@/navigation/auth/AuthContext';
import { createAuthGate } from '@/navigation/auth/authGate';

import { AppImage } from '@/components/Molecules/AppImage';
import { FALLBACK_IMAGE } from '@/constants/favorites';
import { APP_ROUTER } from '@/constants/ROUTER';
import { uiEventBus } from '@/core';
import type { AppRestyleTheme } from '@/theme';
import { trackCtaPress, trackTabLongPress, trackTabPress } from '@/utils/bottomTabsAnalytics';
import Animated, { FadeIn } from 'react-native-reanimated';
import { appBottomTabsRef } from '../components/AppBottomTabs/bottomTabsRef';
import { getActiveAppTabFromRootState } from './addons/getActiveAppTabFromRootState';
import { rootNavigationRef } from './addons/navigationRef';
import { SafeAppNavigator, SafeAuthNavigator, SafeModalScreen } from './addons/SafeDetailsScreen';
import { RootStack } from './addons/stackCteate';

const IsAuthResolvedComponent = () => {
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Animated.View entering={FadeIn} style={{ flex: 1, backgroundColor: 'white' }}>
        <AppImage source={FALLBACK_IMAGE} contentFit='contain' containerStyle={{ flex: 1, backgroundColor: 'white' }} />
      </Animated.View>
    </View>
  );
}

export function RootNavigator() {
  const colorScheme = useColorScheme();
  const { colors } = useTheme<AppRestyleTheme>();
  const rootSurfaceStyle = useMemo(
    () => [styles.root, { backgroundColor: colors.backgroundRegular }],
    [colors.backgroundRegular],
  );
  const { isSignedIn, isAuthResolved } = useAuth();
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
  const unreadChats = useChatsTabUnreadIndicator(isSignedIn);

  const authGate = createAuthGate({
    isSignedIn,
    navigateToAuth: () => {
      if (!rootNavigationRef.isReady()) return;
      rootNavigationRef.dispatch(CommonActions.navigate('Auth'));
    },
  });
  const [, forceRerender] = useState(0);

  const handleStateChange = useCallback(() => {
    forceRerender((x) => x + 1);
  }, []);


  if (!isAuthResolved) {
    return (
      <IsAuthResolvedComponent />
    );
  }

  return (
    <View style={rootSurfaceStyle}>
      <NavigationContainer
        ref={rootNavigationRef}
        theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
        onStateChange={handleStateChange}
      >
        <RootStack.Navigator>
          <RootStack.Screen
            name='App'
            component={SafeAppNavigator}
            options={{ headerShown: false }}
          />
          <RootStack.Screen
            name='Auth'
            component={SafeAuthNavigator}
            options={{ headerShown: false }}
          />

          <RootStack.Screen
            name='Modal'
            component={SafeModalScreen}
            options={{ presentation: 'modal', headerShown: false }}
          />
        </RootStack.Navigator>
      </NavigationContainer>

      <AppBottomTabs
        ref={appBottomTabsRef}
        activeTab={getActiveAppTabFromRootState()}
        unreadChats={unreadChats}
        onCtaPress={() => {
          authGate.guardRoute(APP_ROUTER.CreateListing, () => {
            if (!rootNavigationRef.isReady()) return;
            trackCtaPress();
            rootNavigationRef.dispatch(
              CommonActions.navigate('App', {
                screen: APP_ROUTER.CreateListing,
              })
            );
          });
        }}
        onTabPress={(tab) => {
          authGate.guardRoute(tab, () => {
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
          });
        }}
        onTabLongPress={(tab) => {
          if (!rootNavigationRef.isReady()) return;
          trackTabLongPress(tab);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
