import React from 'react';
import { FlatList, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { ModalWrapper, useModalChrome } from '@/wrapper/Modal';

import { createSearchableModalStyles } from '@/components/Modal/_shared/createSearchableModalStyles';
import type { CategoryTreeSearchModalScreenProps, CategoryTreeSearchRow } from './CategoryTreeSearchModal.types';

type SearchableModalStyles = ReturnType<typeof createSearchableModalStyles>;

type CategoryTreeSearchModalContentProps = Omit<CategoryTreeSearchModalScreenProps, 'visible' | 'onDismissModal'> & {
  styles: SearchableModalStyles;
};

function CategoryTreeSearchModalContent({
  styles,
  title,
  closeLabel,
  searchPlaceholder,
  query,
  rows,
  loading,
  errorText,
  onHeaderClose,
  onSearchChange,
  onItemPress,
  onRetry,
  optionTestIDPrefix,
  headerTestIDPrefix,
  searchInputTestID,
  selectionClearLabel,
  onSelectionClear,
}: CategoryTreeSearchModalContentProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const chrome = useModalChrome();

  const MODAL_HEIGHT_RATIO = 0.82;
  const MIN_LIST_HEIGHT = ms(140);
  const RESERVED_HEIGHT = ms(190);

  const [isSearchFocused, setIsSearchFocused] = React.useState(false);

  const listMaxHeight = React.useMemo(() => {
    const keyboardDelta = isSearchFocused ? chrome.keyboardHeight : 0;
    return chrome.sheetMaxHeight(MODAL_HEIGHT_RATIO, RESERVED_HEIGHT, MIN_LIST_HEIGHT, {
      extraSubtract: keyboardDelta,
    });
  }, [chrome, isSearchFocused]);

  const dynamicStyles = React.useMemo(() => {
    return StyleSheet.create({
      listMaxHeight: {
        maxHeight: listMaxHeight,
      },
      listContentFocused: {
        paddingBottom: chrome.listPaddingBottomFocused(ms(16)),
      },
      selectionClearRow: {
        paddingTop: vs(8),
        paddingBottom: vs(6),
        paddingHorizontal: s(4),
      },
      selectionClearText: {
        color: theme.colors.modalLinkText,
        fontSize: ms(14),
        fontWeight: '600',
      },
    });
  }, [chrome, listMaxHeight, theme.colors.modalLinkText]);

  const renderItem = React.useCallback(
    ({ item }: { item: CategoryTreeSearchRow }) => {
      const showChevron = item.showChevron === true;
      return (
        <View style={styles.optionRowWrap}>
          <ModalOptionRow
            item={{
              id: item.id,
              label: item.label,
              subtitle: item.subtitle,
              disabled: item.disabled,
              leading: item.icon ? { type: 'icon', icon: item.icon } : { type: 'none' },
            }}
            onPress={() => {
              if (isSearchFocused) {
                Keyboard.dismiss();
                setIsSearchFocused(false);
              }
              onItemPress(item.id);
            }}
            chevron={showChevron}
            testID={`${optionTestIDPrefix}-option-${item.id.replace(/\//g, '__')}`}
          />
        </View>
      );
    },
    [isSearchFocused, onItemPress, optionTestIDPrefix, styles.optionRowWrap],
  );

  const keyExtractor = React.useCallback((item: CategoryTreeSearchRow) => item.id, []);

  const listFooter = React.useMemo(() => {
    if (!onSelectionClear) {
      return null;
    }
    return (
      <Pressable
        accessibilityRole='button'
        testID={`${optionTestIDPrefix}-selection-clear`}
        hitSlop={8}
        onPress={onSelectionClear}
        style={dynamicStyles.selectionClearRow}
      >
        <Text style={dynamicStyles.selectionClearText}>{selectionClearLabel ?? ''}</Text>
      </Pressable>
    );
  }, [
    dynamicStyles.selectionClearRow,
    dynamicStyles.selectionClearText,
    onSelectionClear,
    optionTestIDPrefix,
    selectionClearLabel,
  ]);

  return (
    <View style={styles.card}>
      <ModalAppHeader
        title={title}
        closeLabel={closeLabel}
        showCloseButton
        onClose={onHeaderClose}
        testIDPrefix={headerTestIDPrefix}
      />

      <View style={{ flex: 1 }}>
        <TextInput
          testID={searchInputTestID}
          style={styles.searchInput}
          value={query}
          placeholder={searchPlaceholder}
          onChangeText={onSearchChange}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
          placeholderTextColor={theme.colors.modalSearchPlaceholder}
        />

        {loading && rows.length === 0 ? <ModalState kind='loading' /> : null}

        {!loading && errorText ? (
          <ModalState kind='error' title={errorText} onRetry={onRetry} testIDPrefix='category-tree-search-modal' />
        ) : null}

        {!loading && !errorText && rows.length === 0 ? (
          <ModalState kind='empty' testIDPrefix='category-tree-search-modal' />
        ) : null}
        {!errorText && rows.length > 0 ? (
          <FlatList
            testID='category-tree-search-modal-list'
            data={rows}
            extraData={i18n.locale}
            style={[styles.list, dynamicStyles.listMaxHeight]}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            ListFooterComponent={listFooter}
            contentContainerStyle={[
              styles.listContent,
              isSearchFocused ? dynamicStyles.listContentFocused : null,
            ]}
            keyboardShouldPersistTaps='handled'
          />
        ) : null}

        {onSelectionClear && rows.length === 0 ? (
          <Pressable
            accessibilityRole='button'
            testID={`${optionTestIDPrefix}-selection-clear`}
            hitSlop={8}
            onPress={onSelectionClear}
            style={dynamicStyles.selectionClearRow}
          >
            <Text style={dynamicStyles.selectionClearText}>{selectionClearLabel ?? ''}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export function CategoryTreeSearchModalScreen({
  visible,
  onDismissModal,
  ...rest
}: CategoryTreeSearchModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createSearchableModalStyles(theme.colors), [theme.colors]);

  return (
    <ModalWrapper visible={visible} onClose={onDismissModal} bottomSheet useScrollView={false}>
      <CategoryTreeSearchModalContent {...rest} styles={styles} />
    </ModalWrapper>
  );
}
