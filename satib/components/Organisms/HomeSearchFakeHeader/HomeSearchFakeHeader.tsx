import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';
import { Text, View } from '@/components/Themed';

export type HomeSearchFakeHeaderProps = {
  title: string;
  searchPlaceholder?: string;
  onPressMenu?: () => void;
  onPressNotifications?: () => void;
  onPressSearch?: () => void;
};

export const HomeSearchFakeHeader = memo(function HomeSearchFakeHeader({
  title,
  onPressMenu,
  onPressNotifications,
  searchPlaceholder='Поиск...',
  onPressSearch,
}: HomeSearchFakeHeaderProps) {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();

  const text = Colors[scheme].text;
  const actionBg = '#fff';

  return (
    <View style={[styles.wrap, { paddingTop: insets.top }]} testID='home-search-fake-header'>
      <View style={styles.title}>
        <Text>{title}</Text>
      </View>
      <View style={styles.row}>
        <Pressable style={styles.search} testID='home-search-fake' onPress={onPressSearch}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
              <AppTextField
                label=''
                value=''
                placeholder={searchPlaceholder}
                fakePlaceholder
                mode='picker'
                onChangeText={() => undefined}
                onPress={onPressSearch}
                testID='home-search-fake-field'
              />
            <Pressable
              accessibilityRole='button'
              testID='home-menu-button'
              onPress={onPressMenu}
              style={({ pressed }) => [styles.actionBtn, { position: 'absolute', right: 0, zIndex: 100, backgroundColor: actionBg, opacity: pressed ? 0.85 : 1 }]}
              hitSlop={ms(6)}
            >
              <SymbolView
                name={{ ios: 'line.3.horizontal', android: 'menu', web: 'menu' }}
                size={s(18)}
                tintColor={text}
              />
            </Pressable>
          </View>


          <Pressable
            accessibilityRole='button'
            testID='home-notifications-button'
            onPress={onPressNotifications}
            style={({ pressed }) => [styles.bellBtn, { backgroundColor: actionBg, opacity: pressed ? 0.85 : 1 }]}
            hitSlop={ms(6)}
          >
            <SymbolView
              name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
              size={s(18)}
              tintColor={text}
            />
          </Pressable>
        </Pressable>

      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'hsla(0, 0%, 0%, 0.08)',
  },
  title: {
    paddingTop: vs(4),
    paddingBottom: vs(8),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10),
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    minHeight: vs(44),
    gap: s(8),
  },
  actionBtn: {
    width: s(38),
    height: vs(38),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBtn: {
    width: s(38),
    height: vs(38),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

