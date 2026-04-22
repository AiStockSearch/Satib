import { useCallback, useMemo } from 'react';
import { FlatList, View } from 'react-native';

import { ActionModalTextInputSheet } from '@/components/Modal/ActionModal';
import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal/SearchableListModal.connected';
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
    isSearchableListVisible,
    isTextModalVisible,
    modalItems,
    selectedIds,
    modalMode,
    onCloseActive,
    onSubmitSelection,
    onRetry,
    inputTitle,
    inputLabel,
    inputPlaceholder,
    inputValue,
    onChangeInputValue,
    onApplyInputValue,
    inputKeyboardType,
    inputStatus,
    inputErrorText,
  } = props;

  const keyExtractor = useCallback((x: CharacteristicWizardRowVm) => x.code, []);

  const renderItem = useCallback(
    ({ item }: { item: CharacteristicWizardRowVm }) => {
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
    [onPressRow, styles.rowWrap],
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
          testID="listing-wizard-step2-list"
          style={styles.list}
          contentContainerStyle={styles.listContent}
          data={rows}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={listHeader ?? undefined}
          ListFooterComponent={listFooter}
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

      <ActionModalTextInputSheet
        visible={isTextModalVisible}
        title={inputTitle}
        closeLabel={copy.closeLabel}
        label={inputLabel}
        placeholder={inputPlaceholder}
        value={inputValue}
        onChangeText={onChangeInputValue}
        primaryLabel={copy.inputSubmitLabel}
        secondaryLabel={copy.inputCancelLabel}
        onPrimaryPress={onApplyInputValue}
        onSecondaryPress={onCloseActive}
        keyboardType={inputKeyboardType}
        inputStatus={inputStatus}
        inputErrorText={inputErrorText}
        testIDPrefix="listing-wizard-step2-input"
      />
    </>

  );
}

// Backward-compatible export while typoed symbol is still referenced.
export const CharacteriscticWizardView = CharacteristicWizardView;

