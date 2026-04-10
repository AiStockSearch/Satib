/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionModal } from '@/components/Modal/ActionModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { AppRestyleProvider, appRestyleThemeLight } from '@/theme';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';

import { SettingsScreenView } from './Settings.screen';
import type { SettingsBlockModel } from './Settings.types';

type FlowFixtureProps = {
  hasUserId: boolean;
  initialConfirmVisible?: boolean;
  initialDeleteErrorVisible?: boolean;
  initialAuthVisible?: boolean;
  longLabels?: boolean;
  manyRows?: boolean;
};

function FlowFixture({
  hasUserId,
  initialConfirmVisible = false,
  initialDeleteErrorVisible = false,
  initialAuthVisible = false,
  longLabels = false,
  manyRows = false,
}: FlowFixtureProps) {
  const [confirmVisible, setConfirmVisible] = React.useState(initialConfirmVisible);
  const [authVisible, setAuthVisible] = React.useState(initialAuthVisible);
  const [deleteErrorVisible, setDeleteErrorVisible] = React.useState(initialDeleteErrorVisible);

  const onPressDelete = React.useCallback(() => {
    if (!hasUserId) {
      setAuthVisible(true);
      return;
    }
    setConfirmVisible(true);
  }, [hasUserId]);

  const baseRows: SettingsActionRowModel[] = [
    { id: 'edit-contacts', label: 'Изменить контактные данные', onPress: () => undefined },
    { id: 'edit-email', label: 'Изменить email-адрес', onPress: () => undefined },
    { id: 'requisites', label: 'Реквизиты', onPress: () => undefined },
    { id: 'notifications', label: 'Настройки уведомлений', onPress: () => undefined },
    { id: 'delete-account', label: 'Удалить учётную запись', onPress: onPressDelete },
  ];

  const rows: SettingsActionRowModel[] = React.useMemo(() => {
    const withOptionalLong = longLabels
      ? baseRows.map((r) => ({
          ...r,
          label: `${r.label} — очень длинный текст строки для проверки переноса и выравнивания в SettingsActionRow`,
        }))
      : baseRows;

    if (!manyRows) return withOptionalLong;
    return [
      ...withOptionalLong,
      ...Array.from({ length: 12 }, (_, idx) => ({
        id: `extra-${idx + 1}`,
        label: longLabels ? `Доп. пункт настроек №${idx + 1} — длинная подпись` : `Доп. пункт настроек №${idx + 1}`,
        onPress: () => undefined,
      })),
    ];
  }, [baseRows, longLabels, manyRows, onPressDelete]);

  const blocks: SettingsBlockModel[] = [
    {
      id: 'profile-block',
      rows,
      backgroundColor: appRestyleThemeLight.colors.settingsCardSurface,
    },
  ];

  return (
    <View style={styles.root}>
      <SettingsScreenView
        screenBg={appRestyleThemeLight.colors.settingsScreenCanvas}
        cardBorder={appRestyleThemeLight.colors.settingsCardBorder}
        separatorColor={appRestyleThemeLight.colors.settingsRowSeparator}
        bottomInset={0}
        blocks={blocks}
        headerTitle='Настройки профиля'
        onPressBack={() => undefined}
      />

      <ActionModal
        visible={confirmVisible}
        title='Удалить аккаунт?'
        description='После удаления все ваши данные, объявления и сообщения будут безвозвратно удалены'
        primaryLabel='Удалить навсегда'
        secondaryLabel='Отмена'
        onPrimaryPress={() => setConfirmVisible(false)}
        onSecondaryPress={() => setConfirmVisible(false)}
        testIDPrefix='delete-account-modal'
      />

      <StatusModal
        visible={authVisible}
        title='Нужна авторизация'
        description='Чтобы удалить аккаунт, сначала войдите в приложение.'
        buttonLabel='Понятно'
        onClose={() => setAuthVisible(false)}
        testIDPrefix='delete-account-auth-required'
      />
      <StatusModal
        visible={deleteErrorVisible}
        title='Не удалось удалить аккаунт'
        description='Произошла ошибка при удалении. Попробуйте снова.'
        buttonLabel='Повторить'
        onClose={() => setDeleteErrorVisible(false)}
        testIDPrefix='delete-account-error'
      />
    </View>
  );
}

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>{children}</LinguiProvider>
    </AppRestyleProvider>
  );
}

export default {
  DeleteFlowAuthorized: () => (
    <WithProviders>
      <FlowFixture hasUserId />
    </WithProviders>
  ),
  DeleteFlowConfirmOpened: () => (
    <WithProviders>
      <FlowFixture hasUserId initialConfirmVisible />
    </WithProviders>
  ),
  DeleteFlowErrorStatus: () => (
    <WithProviders>
      <FlowFixture hasUserId initialDeleteErrorVisible />
    </WithProviders>
  ),
  DeleteFlowMissingUser: () => (
    <WithProviders>
      <FlowFixture hasUserId={false} />
    </WithProviders>
  ),

  LongLabels: () => (
    <WithProviders>
      <FlowFixture hasUserId longLabels />
    </WithProviders>
  ),

  ManyRows: () => (
    <WithProviders>
      <FlowFixture hasUserId manyRows />
    </WithProviders>
  ),

  ManyRows_LongLabels: () => (
    <WithProviders>
      <FlowFixture hasUserId manyRows longLabels />
    </WithProviders>
  ),

  AuthRequiredStatusOpened: () => (
    <WithProviders>
      <FlowFixture hasUserId={false} initialAuthVisible />
    </WithProviders>
  ),
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

