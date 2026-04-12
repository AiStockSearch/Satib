import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import type { OurCompanyViewModel } from '../OurCompany.types';
import { OurCompanyContent } from './OurCompanyContent';

const Stack = createNativeStackNavigator();

const noopHandlers = {
  onPressBack: () => undefined,
};

const baseVm: OurCompanyViewModel = {
  requisitesTitle: 'Реквизиты ООО "Satib"',
  requisitesRows: [
    { label: 'Полное наименование', value: 'Общество с ограниченной ответственностью "Satib"' },
    { label: 'Юридический адрес', value: '105082, г. Ташкент, Спартаковская площадь, д. 16/15, стр. 6' },
    { label: 'ИНН', value: '9701048328' },
  ],
  mapCaption: 'Москва • Россия',
  useYandexMap: false,
};

function FixtureShell({ vm }: { vm: OurCompanyViewModel }) {
  // LegalFooter использует useNavigation(), поэтому даём минимальный NavigationContainer.
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name='OurCompany'
            component={() => <OurCompanyContent vm={vm} {...noopHandlers} />}
          />
          <Stack.Screen name='Policy' component={() => <View />} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => <FixtureShell vm={baseVm} />,
  EmptyRows: () => <FixtureShell vm={{ ...baseVm, requisitesRows: [] }} />,
  LongValues: () => (
    <FixtureShell
      vm={{
        ...baseVm,
        requisitesRows: [
          {
            label: 'Юридический адрес',
            value: 'Очень длинное значение реквизита для проверки переносов/отображения в таблице: очень длинное значение реквизита',
          },
        ],
      }}
    />
  ),
};

