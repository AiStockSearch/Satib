import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { useColorScheme } from '@/components/useColorScheme';

import { SettingsScreenView } from './Settings.screen';
import type { SettingsBlockModel } from './Settings.types';

const ICONS = {
  wallet: { ios: 'creditcard', android: 'credit_card', web: 'creditcard' },
  gift: { ios: 'gift', android: 'gift', web: 'gift' },
  alert: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  ads: { ios: 'doc.text', android: 'description', web: 'doc' },
  message: { ios: 'message', android: 'chat', web: 'chat' },
  bell: { ios: 'bell', android: 'notifications', web: 'notifications' },
  paid: { ios: 'briefcase', android: 'work', web: 'briefcase' },
  profile: { ios: 'person.crop.circle', android: 'account_circle', web: 'person' },
  review: { ios: 'star', android: 'star', web: 'star' },
  payment: { ios: 'banknote', android: 'payments', web: 'banknote' },
  help: { ios: 'questionmark.circle', android: 'help', web: 'question' },
  logout: { ios: 'arrow.right.square', android: 'logout', web: 'logout' },
} as const;

function toIcon(name: unknown): React.ComponentProps<typeof SymbolView>['name'] {
  return name as React.ComponentProps<typeof SymbolView>['name'];
}

export const SettingsScreen = memo(function SettingsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();

  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';
  const cardBg = scheme === 'dark' ? 'rgba(255,255,255,0.06)' : '#FFFFFF';
  const cardBorder = scheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
  const separatorColor = scheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
  const logoutBg = scheme === 'dark' ? 'rgba(255,255,255,0.08)' : '#F3F4F6';

  const blocks = useMemo<SettingsBlockModel[]>(
    () => {
      const topRows: SettingsActionRowModel[] = [
        {
          id: 'balance',
          label: i18n._(t`Баланс`),
          value: '120 000 сум',
          leftIcon: toIcon(ICONS.wallet),
          onPress: () => undefined,
        },
        {
          id: 'bonuses',
          label: i18n._(t`Бонусы`),
          value: '0 сум',
          leftIcon: toIcon(ICONS.gift),
          onPress: () => undefined,
        },
        {
          id: 'package-left',
          label: i18n._(t`В пакете осталось`),
          value: '5 объявлений',
          leftIcon: toIcon(ICONS.alert),
          onPress: () => undefined,
        },
      ];

      const mainRows: SettingsActionRowModel[] = [
        { id: 'my-ads', label: i18n._(t`Мои объявления`), leftIcon: toIcon(ICONS.ads), onPress: () => undefined },
        {
          id: 'messages',
          label: i18n._(t`Сообщения`),
          badgeCount: 5,
          leftIcon: toIcon(ICONS.message),
          onPress: () => undefined,
        },
        {
          id: 'notifications',
          label: i18n._(t`Уведомления`),
          badgeCount: 5,
          leftIcon: toIcon(ICONS.bell),
          onPress: () => undefined,
        },
        { id: 'paid', label: i18n._(t`Платные услуги`), leftIcon: toIcon(ICONS.paid), onPress: () => undefined },
        {
          id: 'profile-settings',
          label: i18n._(t`Настройки профиля`),
          leftIcon: toIcon(ICONS.profile),
          onPress: () => undefined,
        },
        { id: 'reviews', label: i18n._(t`Мои отзывы`), leftIcon: toIcon(ICONS.review), onPress: () => undefined },
        { id: 'payments', label: i18n._(t`Платежи`), leftIcon: toIcon(ICONS.payment), onPress: () => undefined },
        { id: 'help', label: i18n._(t`Помощь`), leftIcon: toIcon(ICONS.help), onPress: () => undefined },
      ];

      const logoutRows: SettingsActionRowModel[] = [
        {
          id: 'logout',
          label: i18n._(t`Выйти из аккаунта`),
          leftIcon: toIcon(ICONS.logout),
          kind: 'logout',
          onPress: () => undefined,
        },
      ];

      return [
        { id: 'wallet-block', rows: topRows, backgroundColor: cardBg },
        { id: 'main-block', rows: mainRows, backgroundColor: cardBg },
        { id: 'logout-block', rows: logoutRows, backgroundColor: logoutBg },
      ];
    },
    [i18n, cardBg, logoutBg]
  );

  return (
    <SettingsScreenView
      screenBg={screenBg}
      cardBorder={cardBorder}
      separatorColor={separatorColor}
      bottomInset={insets.bottom}
      topInset={insets.top}
      blocks={blocks}
      avatarUri={avatarUri}
      onAvatarChange={setAvatarUri}
    />
  );
});

