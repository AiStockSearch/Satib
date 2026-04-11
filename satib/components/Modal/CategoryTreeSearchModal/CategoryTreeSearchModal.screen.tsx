import React from 'react';
import { Dimensions, FlatList, Keyboard, TextInput, View } from 'react-native';
import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';

import { ModalAppHeader, ModalOptionRow, ModalState } from '@/components/Molecules/Modal';
import type { AppRestyleTheme } from '@/theme';
import { ms } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal';

import { createSearchableModalStyles } from '@/components/Modal/_shared/createSearchableModalStyles';
import type { CategoryTreeSearchModalScreenProps, CategoryTreeSearchRow } from './CategoryTreeSearchModal.types';

export function CategoryTreeSearchModalScreen({
  visible,
  title,
  closeLabel,
  searchPlaceholder,
  query,
  rows,
  loading,
  errorText,
  onDismissModal,
  onHeaderClose,
  onSearchChange,
  onItemPress,
  onRetry,
  optionTestIDPrefix,
  headerTestIDPrefix,
  searchInputTestID,
}: CategoryTreeSearchModalScreenProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => createSearchableModalStyles(theme.colors), [theme.colors]);

  const screenHeight = Dimensions.get('window').height;
  const MODAL_HEIGHT_RATIO = 0.82;
  const MIN_LIST_HEIGHT = ms(140);
  const RESERVED_HEIGHT = ms(190);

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
    const baseModalHeight = screenHeight * MODAL_HEIGHT_RATIO;
    const keyboardDelta = isSearchFocused ? keyboardHeight : 0;
    const computed = baseModalHeight - RESERVED_HEIGHT - keyboardDelta;
    return Math.max(MIN_LIST_HEIGHT, computed);
  }, [isSearchFocused, keyboardHeight, screenHeight]);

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

  return (
    <ModalWrapper visible={visible} onClose={onDismissModal} bottomSheet useScrollView={false}>
      <View style={styles.card}>
        <ModalAppHeader
          title={title}
          closeLabel={closeLabel}
          showCloseButton
          onClose={onHeaderClose}
          testIDPrefix={headerTestIDPrefix}
        />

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
            style={[styles.list, { maxHeight: listMaxHeight }]}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            contentContainerStyle={[
              styles.listContent,
              isSearchFocused && {
                paddingBottom: keyboardHeight + ms(16),
              },
            ]}
            keyboardShouldPersistTaps='handled'
          />
        ) : null}
      </View>
    </ModalWrapper>
  );
}
