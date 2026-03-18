import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';

import { AppBottomTabs } from '@/components/AppBottomTabs';
import { AppHeader } from '@/components/AppHeader';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { TabOneScreen } from '@/screens/TabOneScreen';
import { TabTwoScreen } from '@/screens/TabTwoScreen';

import type { AppStackParamList, RootStackParamList, RootTabsParamList } from './types';

type Props = NativeStackScreenProps<AppStackParamList, 'RootTabs'>;

const Tab = createBottomTabNavigator<RootTabsParamList>();

export function RootTabsNavigator({ navigation }: Props) {
  const colorScheme = useColorScheme();

  const baseScreenOptions: BottomTabNavigationOptions = {
    tabBarActiveTintColor: Colors[colorScheme].tint,
    // На web отключаем статический render header, чтобы не ловить hydration issue.
    headerShown: useClientOnlyValue(false, true),
    header: ({ navigation: tabNav, options, route }) => {
      const title =
        typeof options.title === 'string'
          ? options.title
          : typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : route.name;

      const rightActions =
        route.name === 'TabOne'
          ? [
              {
                key: 'info',
                accessibilityLabel: 'Информация',
                icon: { ios: 'info.circle', android: 'info', web: 'info' } as const,
                onPress: () =>
                  navigation
                    .getParent<NativeStackScreenProps<RootStackParamList>['navigation']>()
                    ?.navigate('Modal', { from: 'tab-one' }),
              },
            ]
          : [];

      return (
        <AppHeader
          title={title}
          canGoBack={tabNav.canGoBack()}
          onPressBack={() => tabNav.goBack()}
          rightActions={rightActions}
        />
      );
    },
  };

  return (
    <Tab.Navigator
      screenOptions={baseScreenOptions}
      tabBar={(props) => <AppBottomTabs {...props} />}
    >
      <Tab.Screen
        name='TabOne'
        component={TabOneScreen}
        options={{
          title: 'Tab One',
        }}
      />
      <Tab.Screen
        name='TabTwo'
        component={TabTwoScreen}
        options={{
          title: 'Tab Two',
        }}
      />
    </Tab.Navigator>
  );
}
