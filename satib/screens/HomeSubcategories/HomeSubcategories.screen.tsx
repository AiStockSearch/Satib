import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppHeader } from '@/wrapper/AppHeader';
import type { AppRestyleTheme } from '@/theme';

export type HomeSubcategoriesItem = {
  id: string;
  title: string;
};

export type HomeSubcategoriesViewProps = {
  title: string;
  isLoading: boolean;
  isError: boolean;
  items: HomeSubcategoriesItem[];
  onPressBack: () => void;
  onRetry: () => void;
  onPressItem: (item: HomeSubcategoriesItem) => void;
};

export function HomeSubcategoriesView({
  title,
  isLoading,
  isError,
  items,
  onPressBack,
  onRetry,
  onPressItem,
}: HomeSubcategoriesViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themedStyles = React.useMemo(
    () =>
      StyleSheet.create({
        metaText: { color: colors.profileReviewsMuted, fontSize: 16, textAlign: 'center' },
        retryText: { color: colors.avatarUploadPickerLink, fontSize: 16, marginTop: 12 },
        rowText: { fontSize: 16, color: colors.profileNameOnCanvas },
        separator: {
          height: StyleSheet.hairlineWidth,
          backgroundColor: colors.settingsRowSeparator,
          marginHorizontal: 16,
        },
      }),
    [colors]
  );

  return (
    <View style={styles.container} testID='home-subcategories-screen'>
      <AppHeader
        mode='title'
        variant='light'
        title={title}
        testID='home-subcategories-header'
        canGoBack
        onPressBack={onPressBack}
      />

      {isLoading ? (
        <View style={styles.center} testID='home-subcategories-loading'>
          <Text style={themedStyles.metaText}>Загрузка...</Text>
        </View>
      ) : isError ? (
        <View style={styles.center} testID='home-subcategories-error'>
          <Text style={themedStyles.metaText}>Не удалось загрузить подкатегории</Text>
          <Pressable onPress={onRetry} testID='home-subcategories-retry'>
            <Text style={themedStyles.retryText}>Повторить</Text>
          </Pressable>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.center} testID='home-subcategories-empty'>
          <Text style={themedStyles.metaText}>Нет подкатегорий</Text>
        </View>
      ) : (
        <FlatList
          testID='home-subcategories-list'
          data={items}
          keyExtractor={(x) => x.id}
          renderItem={({ item }) => (
            <Pressable onPress={() => onPressItem(item)} style={styles.row} testID={`home-subcategories-item-${item.id}`}>
              <Text style={themedStyles.rowText}>{item.title}</Text>
            </Pressable>
          )}
          ItemSeparatorComponent={() => <View style={themedStyles.separator} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  row: { paddingHorizontal: 16, paddingVertical: 14 },
});

