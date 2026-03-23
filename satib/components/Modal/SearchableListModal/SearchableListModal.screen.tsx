import React from 'react';
import { ActivityIndicator, FlatList, Pressable, TextInput, View } from 'react-native';
import { Typography } from '@/components/Typography';
import { ModalWrapper } from '@/wrapper/Modal';
import { searchableListModalStyles as styles } from './SearchableListModal.styles';
import type { SearchItem, SearchableListModalScreenProps } from './SearchableListModal.types';

function StateBlock({
  text,
  retryLabel,
  onRetry,
}: {
  text: string;
  retryLabel?: string;
  onRetry?: () => void;
}) {
  return (
    <View style={styles.centerState}>
      <Typography style={styles.stateText}>{text}</Typography>
      {onRetry ? (
        <Pressable style={styles.retryButton} onPress={onRetry} testID="searchable-list-modal-retry">
          <Typography style={styles.retryText}>{retryLabel ?? 'Повторить'}</Typography>
        </Pressable>
      ) : null}
    </View>
  );
}

export function SearchableListModalScreen({
  visible,
  title,
  closeLabel,
  searchPlaceholder,
  submitLabel,
  searchEnabled,
  mode,
  query,
  items,
  selectedIds,
  loading,
  errorText,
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
}: SearchableListModalScreenProps) {
  const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds]);

  const renderItem = React.useCallback(
    ({ item }: { item: SearchItem }) => {
      const selected = selectedSet.has(item.id);
      return (
        <Pressable
          testID={`${optionTestIDPrefix}-${item.id}`}
          disabled={item.disabled}
          onPress={() => onToggleItem(item.id)}
          style={[
            styles.optionRow,
            selected && styles.optionRowSelected,
            item.disabled && styles.optionRowDisabled,
          ]}
        >
          <View style={styles.optionLeft}>
            {item.icon}
            <View>
              <Typography weight='medium' style={styles.optionLabel}>{item.label}</Typography>
              {item.subtitle ? <Typography style={styles.optionSubtitle}>{item.subtitle}</Typography> : null}
            </View>
          </View>
          <Typography weight='medium' style={styles.optionRight}>
            {mode === 'multi' ? (selected ? '✓' : '+') : '›'}
          </Typography>
        </Pressable>
      );
    },
    [mode, onToggleItem, optionTestIDPrefix, selectedSet],
  );

  const keyExtractor = React.useCallback((item: SearchItem) => item.id, []);

  const footer = React.useMemo(() => {
    if (!loading || !hasMore) return null;
    return (
      <View style={styles.centerState}>
        <ActivityIndicator />
      </View>
    );
  }, [hasMore, loading]);

  return (
    <ModalWrapper
      visible={visible}
      onClose={onClose}
      bottomSheet
      useScrollView={false}
      backgroundColor='transparent'
    >
      <View style={styles.card}>
        <Pressable testID={closeButtonTestID} hitSlop={12} style={styles.closeButton} onPress={onClose}>
          <Typography style={styles.closeText}>{closeLabel}</Typography>
        </Pressable>

        <Typography weight='bold' style={styles.title}>{title}</Typography>

        {searchEnabled ? (
          <TextInput
            testID={searchInputTestID}
            style={styles.searchInput}
            value={query}
            placeholder={searchPlaceholder}
            onChangeText={onSearchChange}
            placeholderTextColor="#9ba0a8"
          />
        ) : null}

        {loading && items.length === 0 ? (
          <View style={styles.centerState}>
            <ActivityIndicator />
          </View>
        ) : null}

        {!loading && errorText ? <StateBlock text={errorText} onRetry={onRetry} /> : null}

        {!loading && !errorText && items.length === 0 ? (
          <StateBlock text='Ничего не найдено' />
        ) : null}

        {!errorText && items.length > 0 ? (
          <FlatList
            testID="searchable-list-modal-list"
            data={items}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            onEndReachedThreshold={0.4}
            onEndReached={() => {
              if (hasMore && onLoadMore) {
                onLoadMore();
              }
            }}
            contentContainerStyle={styles.listContent}
            ListFooterComponent={footer}
            keyboardShouldPersistTaps="handled"
          />
        ) : null}

        {mode === 'multi' ? (
          <Pressable testID={submitButtonTestID} style={styles.submitButton} onPress={onSubmit}>
            <Typography style={styles.submitButtonText}>{submitLabel}</Typography>
          </Pressable>
        ) : null}
      </View>
    </ModalWrapper>
  );
}
