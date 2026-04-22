/* eslint-disable lingui/no-unlocalized-strings */
import { StyleSheet, View } from 'react-native';

import { CharacteristicWizardView } from './screen';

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
  inputValueTitle: 'Введите значение',
  inputSubmitLabel: 'Применить',
  inputCancelLabel: 'Отмена',
  requiredFieldErrorText: 'Обязательное поле',
  invalidNumberErrorText: 'Введите корректное числовое значение',
};

const styles = StyleSheet.create({
  root: { flex: 1, padding: 16, backgroundColor: '#fff' },
  list: { flex: 1 },
  listContent: { paddingBottom: 16 },
  listFooterSpacer: { height: 120 },
  rowWrap: { marginBottom: 10 },
  stateWrap: { alignItems: 'center', justifyContent: 'center' },
  stateTitle: { marginBottom: 8 },
  stateDescription: { opacity: 0.75, marginBottom: 16, textAlign: 'center' },
  retryButtonWrap: { width: 220 },
});

export default {
  Loading: () => (
    <CharacteristicWizardView
      loading={true}
      errorText={null}
      copy={copy}
      styles={styles}
      rows={[]}
      onPressRow={() => undefined}
      onChangeInlineText={() => undefined}
      isSearchableListVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
    />
  ),

  Error: () => (
    <CharacteristicWizardView
      loading={false}
      errorText="Не удалось загрузить характеристики."
      copy={copy}
      styles={styles}
      rows={[]}
      onPressRow={() => undefined}
      onChangeInlineText={() => undefined}
      isSearchableListVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
      onRetry={() => undefined}
    />
  ),

  Empty: () => (
    <CharacteristicWizardView
      loading={false}
      errorText={null}
      copy={copy}
      styles={styles}
      rows={[]}
      onPressRow={() => undefined}
      onChangeInlineText={() => undefined}
      isSearchableListVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
    />
  ),

  FewRows: () => (
    <CharacteristicWizardView
      loading={false}
      errorText={null}
      copy={copy}
      styles={styles}
      rows={[
        {
          code: 'condition',
          label: 'Состояние',
          placeholder: 'Состояние',
          valueText: 'Новый',
          status: 'default',
        },
        {
          code: 'brand',
          label: 'Бренд',
          placeholder: 'Бренд',
          valueText: 'Nike',
          status: 'default',
        },
        {
          code: 'size',
          label: 'Размер',
          placeholder: 'Размер',
          valueText: 'M',
          status: 'default',
          disabled: false,
        },
      ]}
      onPressRow={() => undefined}
      onChangeInlineText={() => undefined}
      isSearchableListVisible={false}
      modalItems={[]}
      selectedIds={[]}
      modalMode="single"
      onCloseActive={() => undefined}
      onSubmitSelection={() => undefined}
    />
  ),

  WithFooterPadding: () => (
    <View style={{ flex: 1 }}>
      <CharacteristicWizardView
        loading={false}
        errorText={null}
        copy={copy}
        styles={styles}
        rows={[
          {
            code: 'color',
            label: 'Цвет',
            placeholder: 'Цвет',
            valueText: 'Чёрный',
            status: 'default',
            inlineEdit: 'text',
          },
        ]}
        onPressRow={() => undefined}
        onChangeInlineText={() => undefined}
        isSearchableListVisible={false}
        modalItems={[]}
        selectedIds={[]}
        modalMode="single"
        onCloseActive={() => undefined}
        onSubmitSelection={() => undefined}
      />
    </View>
  ),
};
