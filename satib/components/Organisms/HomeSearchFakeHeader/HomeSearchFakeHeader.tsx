import { SymbolView } from 'expo-symbols';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import React, { memo } from 'react';
import { Pressable, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';
import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';

export type HomeSearchFakeHeaderProps = {
  title: string;
  searchPlaceholder?: string;
  onPressMenu?: () => void;
  onPressNotifications?: () => void;
  onPressSearch?: () => void;
};

export const HomeSearchFakeHeader = memo(function HomeSearchFakeHeader({
  title,
  searchPlaceholder,
  onPressMenu,
  onPressNotifications,
  onPressSearch,
}: HomeSearchFakeHeaderProps) {
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const placeholder = searchPlaceholder ?? i18n._(t`Поиск...`);

  const bg = Colors[scheme].background;
  const text = Colors[scheme].text;
  const inputBg = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.08)' : 'rgb(242,246,249)';
  const border = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.08)' : 'hsla(0, 0%, 0%, 0.08)';
  const placeholderColor = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.55)' : 'hsla(0, 0%, 0%, 0.45)';

  return (
    <View style={[styles.wrap, { backgroundColor: bg, paddingTop: insets.top }]} testID='home-search-fake-header'>
      <Typography variant='heading2' weight='semibold' style={styles.title}>
        {title}
      </Typography>

      <View style={styles.row}>
        <Pressable
          accessibilityRole='button'
          onPress={onPressSearch}
          style={({ pressed }) => [styles.search, { backgroundColor: inputBg, borderColor: border, opacity: pressed ? 0.85 : 1 }]}
          hitSlop={ms(6)}
          testID='home-search-fake'
        >
          <View style={styles.searchInner}>
            <SymbolView
              name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
              size={s(16)}
              tintColor={placeholderColor}
            />
            <TextInput
              value=''
              editable={false}
              placeholder={placeholder}
              placeholderTextColor={placeholderColor}
              style={[styles.searchInput, { color: text }]}
            />
          </View>
        </Pressable>

        <Pressable
          accessibilityRole='button'
          testID='home-menu-button'
          onPress={onPressMenu}
          style={({ pressed }) => [styles.actionBtn, { backgroundColor: inputBg, opacity: pressed ? 0.85 : 1 }]}
          hitSlop={ms(6)}
        >
          <SymbolView
            name={{ ios: 'line.3.horizontal', android: 'menu', web: 'menu' }}
            size={s(18)}
            tintColor={text}
          />
        </Pressable>

        <Pressable
          accessibilityRole='button'
          testID='home-notifications-button'
          onPress={onPressNotifications}
          style={({ pressed }) => [styles.bellBtn, { backgroundColor: inputBg, opacity: pressed ? 0.85 : 1 }]}
          hitSlop={ms(6)}
        >
          <SymbolView
            name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
            size={s(18)}
            tintColor={text}
          />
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
    height: vs(44),
    borderRadius: ms(12),
    borderWidth: StyleSheet.hairlineWidth,
  },
  searchInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(12),
    gap: s(10),
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: ms(14),
    fontWeight: '500',
    paddingVertical: 0,
    margin: 0,
  },
  actionBtn: {
    width: s(44),
    height: s(44),
    borderRadius: ms(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBtn: {
    width: s(44),
    height: s(44),
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

