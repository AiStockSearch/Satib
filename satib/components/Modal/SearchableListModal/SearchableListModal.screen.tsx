import React from 'react';
import { ActivityIndicator, Dimensions, FlatList, Keyboard, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal';

import { createSearchableListModalStyles } from './SearchableListModal.styles';
import type { SearchItem, SearchableListModalScreenProps } from './SearchableListModal.types';

export function SearchableListModalScreen({
  visible,
  title,
  closeLabel,
  showCloseButton = true,
  searchPlaceholder,
  submitLabel,
  searchEnabled,
  mode,
  query,
  items,
  selectedIds,
  loading,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  hasMore,
  onClose,
  onSearchChange,
  onToggleItem,
  onSubmit,
  onLoadMore,
  onRetry,
  optionTestIDPrefix,
  closeButtonTestID,
  submitButtonTestID,
  searchInputTestID,
  multiSelectedSectionTitle,
  multiUnselectedSectionTitle,
}: SearchableListModalScreenProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createSearchableListModalStyles(theme.colors), [theme.colors]);

  const [windowHeight, setWindowHeight] = React.useState(() => Dimensions.get('window').height);

  React.useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) => {
      if (window?.height) setWindowHeight(window.height);
    });
    return () => sub.remove();
  }, []);

  const MODAL_HEIGHT_RATIO = 0.82;
  const MIN_LIST_HEIGHT = ms(140);
  const MULTI_RESERVED_HEIGHT = ms(230);
  const SINGLE_RESERVED_HEIGHT = ms(190);

  const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds]);
  const [isSearchFocused, setIsSearchFocused] = React.useState(false);
  const [keyboardHeight, setKeyboardHeight] = React.useState(0);

  React.useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const listMaxHeight = React.useMemo(() => {
    const baseModalHeight = windowHeight * MODAL_HEIGHT_RATIO;
    const reserved = mode === 'multi' ? MULTI_RESERVED_HEIGHT : SINGLE_RESERVED_HEIGHT;
    const keyboardDelta = isSearchFocused ? keyboardHeight : 0;
    const computed = baseModalHeight - reserved - keyboardDelta;
    return Math.max(MIN_LIST_HEIGHT, computed);
  }, [isSearchFocused, keyboardHeight, mode, windowHeight]);

  const selectedItems = React.useMemo(() => items.filter((item) => selectedSet.has(item.id)), [items, selectedSet]);
  const unselectedItems = React.useMemo(
    () => items.filter((item) => !selectedSet.has(item.id)),
    [items, selectedSet],
  );
  const listItems = React.useMemo(
    () => (mode === 'multi' ? [...selectedItems, ...unselectedItems] : items),
    [items, mode, selectedItems, unselectedItems],
  );
  const handleOptionPress = React.useCallback(
    (id: string) => {
      if (isSearchFocused) {
        Keyboard.dismiss();
        setIsSearchFocused(false);
      }
      onToggleItem(id);
    },
    [isSearchFocused, onToggleItem],
  );

  const renderItem = React.useCallback(
    ({ item, index }: { item: SearchItem; index: number }) => {
      const selected = selectedSet.has(item.id);
      const showSelectedLabel = mode === 'multi' && selectedItems.length > 0 && index === 0;
      const showUnselectedLabel = mode === 'multi' && selectedItems.length > 0 && index === selectedItems.length;
      return (
        <View>
          {showSelectedLabel ? (
            <Typography style={styles.sectionTitle}>{multiSelectedSectionTitle}</Typography>
          ) : null}
          {showUnselectedLabel ? (
            <Typography style={styles.sectionTitle}>{multiUnselectedSectionTitle}</Typography>
          ) : null}
          <View
            style={[
              styles.optionRowWrap,
              selected && styles.optionRowSelected,
              item.disabled && styles.optionRowDisabled,
            ]}
          >
            <ModalOptionRow
              item={{
                id: item.id,
                label: item.label,
                subtitle: item.subtitle,
                disabled: item.disabled,
                leading: item.icon ? { type: 'icon', icon: item.icon } : { type: 'none' },
                trailingText: mode === 'multi' ? (selected ? '✓' : '+') : undefined,
              }}
              onPress={handleOptionPress}
              chevron={mode !== 'multi'}
              opaqueSurface={!selected}
              testID={`${optionTestIDPrefix}-${item.id}`}
            />
          </View>
        </View>
      );
    },
    [
      handleOptionPress,
      mode,
      multiSelectedSectionTitle,
      multiUnselectedSectionTitle,
      optionTestIDPrefix,
      selectedItems.length,
      selectedSet,
      styles,
    ],
  );

  const keyExtractor = React.useCallback((item: SearchItem) => item.id, []);

  const listCombinedStyle = React.useMemo(
    () => StyleSheet.flatten([styles.list, { maxHeight: listMaxHeight }]),
    [listMaxHeight, styles.list],
  );

  const listContentContainerStyle = React.useMemo(() => {
    if (!isSearchFocused) return styles.listContent;
    return StyleSheet.flatten([styles.listContent, { paddingBottom: keyboardHeight + ms(16) }]);
  }, [isSearchFocused, keyboardHeight, styles.listContent]);

  const handleEndReached = React.useCallback(() => {
    if (hasMore && onLoadMore) {
      onLoadMore();
    }
  }, [hasMore, onLoadMore]);

  const footer = React.useMemo(() => {
    if (!loading || !hasMore) return null;
    return (
      <View style={styles.centerState}>
        <ActivityIndicator />
      </View>
    );
  }, [hasMore, loading, styles.centerState]);

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet useScrollView={false}>
      <View style={styles.card}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton={showCloseButton}
          onClose={onClose}
          closeButtonTestID={closeButtonTestID}
        />

        {searchEnabled ? (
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
        ) : null}

        {loading && items.length === 0 ? (
          <ModalState kind='loading' />
        ) : null}

        {!loading && errorText ? (
          <ModalState
            kind='error'
            title={errorText}
            retryLabel={retryLabel}
            onRetry={onRetry}
            testIDPrefix='searchable-list-modal'
          />
        ) : null}

        {!loading && !errorText && items.length === 0 ? (
          <ModalState
            kind='empty'
            title={emptyTitle}
            description={emptyDescription}
            testIDPrefix='searchable-list-modal'
          />
        ) : null}

        {!errorText && items.length > 0 ? (
          <FlatList
            testID="searchable-list-modal-list"
            data={listItems}
            style={listCombinedStyle}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            onEndReachedThreshold={0.4}
            onEndReached={handleEndReached}
            contentContainerStyle={listContentContainerStyle}
            ListFooterComponent={footer}
            keyboardShouldPersistTaps="handled"
          />
        ) : null}

        {mode === 'multi' ? (
          <View style={localStyles.multiSubmitWrap}>
            <CtaButton
              testID={submitButtonTestID}
              label={submitLabel}
              onPress={() => {
                if (isSearchFocused) {
                  Keyboard.dismiss();
                  setIsSearchFocused(false);
                }
                onSubmit();
              }}
              size='m'
              variant='primary'
            />
          </View>
        ) : null}
      </View>
    </ModalWrapper>
  );
}

const localStyles = StyleSheet.create({
  multiSubmitWrap: {
    marginBottom: ms(30),
  },
});
