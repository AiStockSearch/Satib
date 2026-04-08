/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { CharacteriscticWizardView } from './screen';

const copy = {
  emptyTitle: 'Нет характеристик',
  emptyDescription: 'Для выбранной категории характеристики не требуются.',
  errorTitle: 'Ошибка',
  retryLabel: 'Повторить',
  yesLabel: 'Да',
  noLabel: 'Нет',
  pickValueTitle: 'Выберите значение',
  pickValueSearchPlaceholder: 'Поиск…',
  applyLabel: 'Применить',
  closeLabel: 'Закрыть',
  inputSubmitLabel: 'Применить',
  inputCancelLabel: 'Отмена',
};

const styles = StyleSheet.create({
  root: { flex: 1, padding: 16, backgroundColor: '#fff' },
  list: { flex: 1 },
  listContent: { paddingBottom: 16 },
  rowWrap: { marginBottom: 10 },
  stateWrap: { alignItems: 'center', justifyContent: 'center' },
  stateTitle: { marginBottom: 8 },
  stateDescription: { opacity: 0.75, marginBottom: 16, textAlign: 'center' },
  retryButtonWrap: { width: 220 },
});

export default {
  Loading: () => (
    <CharacteriscticWizardView
      loading={true}
      errorText={null}
      copy={copy}
      styles={styles}
      rows={[]}
      onPressRow={() => undefined}
      isSearchableListVisible={false}
      isTextModalVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
      inputLabel="Значение"
      inputPlaceholder="Введите…"
      inputValue=""
      onChangeInputValue={() => undefined}
      onApplyInputValue={() => undefined}
      inputKeyboardType="default"
    />
  ),

  Error: () => (
    <CharacteriscticWizardView
      loading={false}
      errorText="Не удалось загрузить характеристики."
      copy={copy}
      styles={styles}
      rows={[]}
      onPressRow={() => undefined}
      isSearchableListVisible={false}
      isTextModalVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
      onRetry={() => undefined}
      inputLabel="Значение"
      inputPlaceholder="Введите…"
      inputValue=""
      onChangeInputValue={() => undefined}
      onApplyInputValue={() => undefined}
      inputKeyboardType="default"
    />
  ),

  Empty: () => (
    <CharacteriscticWizardView
      loading={false}
      errorText={null}
      copy={copy}
      styles={styles}
      rows={[]}
      onPressRow={() => undefined}
      isSearchableListVisible={false}
      isTextModalVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
      inputLabel="Значение"
      inputPlaceholder="Введите…"
      inputValue=""
      onChangeInputValue={() => undefined}
      onApplyInputValue={() => undefined}
      inputKeyboardType="default"
    />
  ),

  FewRows: () => (
    <CharacteriscticWizardView
      loading={false}
      errorText={null}
      copy={copy}
      styles={styles}
      rows={[
        { code: 'condition', label: 'Состояние', valueText: 'Новый' },
        { code: 'brand', label: 'Бренд', valueText: 'Nike' },
        { code: 'size', label: 'Размер', valueText: 'M', disabled: false },
      ]}
      onPressRow={() => undefined}
      isSearchableListVisible={false}
      isTextModalVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
      inputLabel="Значение"
      inputPlaceholder="Введите…"
      inputValue=""
      onChangeInputValue={() => undefined}
      onApplyInputValue={() => undefined}
      inputKeyboardType="default"
    />
  ),

  WithFooterPadding: () => (
    <View style={{ flex: 1 }}>
      <CharacteriscticWizardView
        loading={false}
        errorText={null}
        copy={copy}
        styles={styles}
        rows={[{ code: 'color', label: 'Цвет', valueText: 'Чёрный' }]}
        onPressRow={() => undefined}
        isSearchableListVisible={false}
        isTextModalVisible={false}
        modalItems={[]}
        selectedIds={[]}
        modalMode="single"
        onCloseActive={() => undefined}
        onSubmitSelection={() => undefined}
        inputLabel="Значение"
        inputPlaceholder="Введите…"
        inputValue=""
        onChangeInputValue={() => undefined}
        onApplyInputValue={() => undefined}
        inputKeyboardType="default"
      />
    </View>
  ),
};
