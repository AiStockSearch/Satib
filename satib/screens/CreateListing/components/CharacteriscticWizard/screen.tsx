import { useCallback, useMemo, useRef } from 'react';
import { FlatList, View } from 'react-native';

import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal/SearchableListModal.connected';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { useTextFieldAutoScroll } from '@/components/Molecules/AppTextField/useTextFieldAutoScroll';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { FilterSelectField } from '@/components/Molecules/FilterSelectField/FilterSelectField';
import { ModalState } from '@/components/Molecules/Modal';
import { Typography } from '@/components/Typography';

import type { CharacteristicWizardRowVm, CharacteristicWizardViewProps } from './types';

export function CharacteristicWizardView(props: CharacteristicWizardViewProps) {
  const {
    loading,
    errorText,
    copy,
    styles,
    listHeader,
    rows,
    onPressRow,
    onChangeInlineText,
    isSearchableListVisible,
    modalItems,
    selectedIds,
    modalMode,
    onCloseActive,
    onSubmitSelection,
    onRetry,
  } = props;

  const listRef = useRef<FlatList<CharacteristicWizardRowVm>>(null);

  const scrollToIndex = useCallback((p: { index: number; viewPosition?: number; animated?: boolean }) => {
    listRef.current?.scrollToIndex(p);
  }, []);

  const autoScroll = useTextFieldAutoScroll({
    scroller: { mode: 'flatList', scrollToIndex },
    viewPosition: 0.25,
  });

  const onScrollToIndexFailed = useCallback((info: { index: number; averageItemLength: number }) => {
    const offset = Math.max(0, info.averageItemLength * info.index);
    setTimeout(() => {
      listRef.current?.scrollToOffset({ offset, animated: true });
    }, 120);
  }, []);

  const scheduleScrollToFocusedField = useCallback(
    (fieldId: string) => {
      setTimeout(() => {
        autoScroll.onFieldFocus(fieldId);
      }, 40);
    },
    [autoScroll],
  );

  const keyExtractor = useCallback((x: CharacteristicWizardRowVm) => x.code, []);

  const renderItem = useCallback(
    ({ item, index }: { item: CharacteristicWizardRowVm; index: number }) => {
      if (item.inlineEdit) {
        autoScroll.registerField(item.code, { mode: 'flatList', itemIndex: index });
        const keyboardType =
          item.inlineEdit === 'integer' ? 'numeric' : item.inlineEdit === 'decimal' ? 'decimal-pad' : 'default';
        return (
          <View style={styles.rowWrap}>
            <AppTextField
              testID={`listing-wizard-step2-row-${item.code}`}
              label={item.label}
              value={item.valueText}
              placeholder={item.placeholder}
              onChangeText={(text) => onChangeInlineText(item.code, text)}
              status={item.status}
              errorText={item.errorText}
              editable={!item.disabled}
              onFocus={() => scheduleScrollToFocusedField(item.code)}
              inputProps={{ keyboardType }}
            />
          </View>
        );
      }
      return (
        <View style={styles.rowWrap}>
          <FilterSelectField
            label={item.label}
            value={item.valueText || ''}
            testID={`listing-wizard-step2-row-${item.code}`}
            disabled={item.disabled}
            status={item.status}
            errorText={item.errorText}
            onPress={() => onPressRow(item.code)}
          />
        </View>
      );
    },
    [autoScroll, onChangeInlineText, onPressRow, scheduleScrollToFocusedField, styles.rowWrap],
  );

  const listFooter = useMemo(
    () => <View style={styles.listFooterSpacer} />,
    [styles.listFooterSpacer],
  );

  if (loading) {
    return (
      <View style={[styles.root, styles.stateWrap]} testID="listing-wizard-step2-loading">
        <ModalState kind="loading" />
      </View>
    );
  }

  if (errorText) {
    return (
      <View style={[styles.root, styles.stateWrap]} testID="listing-wizard-step2-error">
        <Typography style={styles.stateTitle} weight="bold">
          {copy.errorTitle}
        </Typography>
        <Typography style={styles.stateDescription}>{errorText}</Typography>
        <View style={styles.retryButtonWrap}>
          <CtaButton
            label={copy.retryLabel}
            onPress={onRetry ?? (() => undefined)}
            size="m"
            variant="primary"
            testID="listing-wizard-step2-retry"
          />
        </View>
      </View>
    );
  }

  if (rows.length === 0 && !listHeader) {
    return (
      <View style={[styles.root, styles.stateWrap]} testID="listing-wizard-step2-empty">
        <Typography style={styles.stateTitle} weight="bold">
          {copy.emptyTitle}
        </Typography>
        <Typography style={styles.stateDescription}>{copy.emptyDescription}</Typography>
      </View>
    );
  }

  return (
    <>
      <View style={styles.root} testID="listing-wizard-step2-root">
        <FlatList
          ref={listRef}
          testID="listing-wizard-step2-list"
          style={styles.list}
          contentContainerStyle={styles.listContent}
          data={rows}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          ListHeaderComponent={listHeader ?? undefined}
          ListFooterComponent={listFooter}
          onScrollToIndexFailed={onScrollToIndexFailed}
        />
      </View>
      <SearchableListModalConnected
        visible={isSearchableListVisible}
        onClose={onCloseActive}
        searchEnabled={modalItems.length > 10}
        title={copy.pickValueTitle}
        closeLabel={copy.closeLabel}
        submitLabel={copy.applyLabel}
        searchPlaceholder={copy.pickValueSearchPlaceholder}
        mode={modalMode}
        items={modalItems}
        selectedIds={selectedIds}
        onSubmitSelection={onSubmitSelection}
        optionTestIDPrefix="listing-wizard-step2-pick"
        closeButtonTestID="listing-wizard-step2-pick-close-button"
        submitButtonTestID="listing-wizard-step2-pick-submit-button"
        searchInputTestID="listing-wizard-step2-pick-search-input"
      />
    </>

  );
}

// Backward-compatible export while typoed symbol is still referenced.
export const CharacteriscticWizardView = CharacteristicWizardView;

