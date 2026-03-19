import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];

export type AppHeaderAction = {
  key: string;
  accessibilityLabel: string;
  icon: SymbolViewName;
  onPress: () => void;
  badge?: 'dot';
};

export type AppHeaderMode = 'title' | 'search';

export type AppHeaderProps = {
  mode?: AppHeaderMode;
  title: string;
  canGoBack?: boolean;
  onPressBack?: () => void;
  rightActions?: AppHeaderAction[];
  searchQuery?: string;
  onChangeSearchQuery?: (value: string) => void;
  searchPlaceholder?: string;
  testID?: string;
};

export const AppHeader = memo(function AppHeader({
  mode = 'title',
  title,
  canGoBack = false,
  onPressBack,
  rightActions = [],
  searchQuery,
  onChangeSearchQuery,
  searchPlaceholder,
  testID,
}: AppHeaderProps) {
  const { i18n } = useLingui();
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();

  const backAccessibilityLabel = i18n._(t`Назад`);
  const searchAccessibilityLabel = i18n._(t`Поиск`);
  const resolvedSearchPlaceholder = searchPlaceholder ?? i18n._(t`Поиск...`);

  const bg = Colors[colorScheme].background;
  const text = Colors[colorScheme].text;
  const border = colorScheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
  const inputBg = colorScheme === 'dark' ? 'rgba(255,255,255,0.08)' : '#F2F3F5';
  const placeholderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.45)';

  return (
    <Animated.View
      entering={FadeInDown.duration(ms(180))}
      exiting={FadeOutUp.duration(ms(160))}
      style={[
        styles.container,
        { paddingTop: insets.top, backgroundColor: bg, borderBottomColor: border },
      ]}
      testID={testID}
    >
      <View style={styles.row}>
        <View style={styles.left}>
          {canGoBack ? (
            <Pressable
              accessibilityRole='button'
              accessibilityLabel={backAccessibilityLabel}
              onPress={onPressBack}
              hitSlop={ms(10)}
              style={styles.iconButton}
            >
              {({ pressed }) => (
                <SymbolView
                  name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
                  size={s(22)}
                  tintColor={text}
                  style={getPressedIconStyle(pressed)}
                />
              )}
            </Pressable>
          ) : (
            <View style={styles.leftPlaceholder} />
          )}
        </View>

        {mode === 'search' ? (
          <View style={styles.searchWrap}>
            <View style={[styles.search, { backgroundColor: inputBg }]}>
              <SymbolView
                name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
                size={18}
                tintColor={placeholderColor}
              />
              <TextInput
                value={searchQuery}
                onChangeText={onChangeSearchQuery}
                placeholder={resolvedSearchPlaceholder}
                placeholderTextColor={placeholderColor}
                autoCorrect={false}
                autoCapitalize='none'
                style={[styles.searchInput, { color: text }]}
                accessibilityLabel={searchAccessibilityLabel}
              />
            </View>
          </View>
        ) : (
          <View style={styles.center} pointerEvents='none'>
            <Text style={[styles.title, { color: text }]} numberOfLines={1}>
              {title}
            </Text>
          </View>
        )}

        <View style={styles.right}>
          {rightActions.slice(0, 2).map((a) => (
            <Pressable
              key={a.key}
              accessibilityRole='button'
              accessibilityLabel={a.accessibilityLabel}
              onPress={a.onPress}
              hitSlop={ms(10)}
              style={styles.iconButton}
            >
              {({ pressed }) => (
                <View style={styles.actionIconWrap}>
                  <SymbolView
                    name={a.icon}
                    size={s(22)}
                    tintColor={text}
                    style={getPressedIconStyle(pressed)}
                  />
                  {a.badge === 'dot' ? <View style={styles.badgeDot} /> : null}
                </View>
              )}
            </Pressable>
          ))}
        </View>
      </View>
    </Animated.View>
  );
});

const getPressedIconStyle = (pressed: boolean) => ({
  opacity: pressed ? 0.5 : 1,
});

const HEADER_HEIGHT = vs(52);
const ICON_BUTTON_SIZE = s(40);

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  row: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(12),
  },
  left: {
    width: s(64),
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  leftPlaceholder: {
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(10),
  },
  searchWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  search: {
    height: vs(40),
    borderRadius: ms(12),
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  searchInput: {
    flex: 1,
    height: vs(40),
    fontSize: ms(14),
    fontWeight: '500',
  },
  right: {
    width: s(64),
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: s(6),
  },
  title: {
    fontSize: ms(17),
    fontWeight: '700',
  },
  iconButton: {
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ms(12),
  },
  actionIconWrap: {
    width: s(22),
    height: vs(22),
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: vs(-2),
    right: s(-2),
    width: s(8),
    height: vs(8),
    borderRadius: ms(999),
    backgroundColor: '#FF3B30',
  },
});
