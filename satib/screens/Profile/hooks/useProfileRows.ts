import { useMemo } from 'react';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { ProfileCopy } from './useProfileCustomText';
import type { RoutesWithoutParams } from '@/navigation/types.helpers';

type ValueKey = 'balance' | 'bonuses' | 'packageLeft';
type ValuesMap = Record<ValueKey, string>;

type RowTemplate = {
  id: string;
  labelKey: keyof ProfileCopy['labels'];
  valueKey?: ValueKey;
  navigateTo?: RoutesWithoutParams;
};

export type UseProfileRowsResult = {
  financeRows: SettingsActionRowModel[];
  actionRows: SettingsActionRowModel[];
  logoutRows: SettingsActionRowModel[];
};

type Deps = {
  navigation: NativeStackNavigationProp<AppStackParamList>;
  copy: ProfileCopy;
  values: ValuesMap;
  financeTemplates: RowTemplate[];
  actionTemplates: RowTemplate[];
  logoutTemplate: RowTemplate;
  messagesBadgeCount: number | undefined;
  notificationsBadgeCount: number | undefined;
  onLogoutPress: () => void;
};

function navigateProfileRoute(
  navigation: NativeStackNavigationProp<AppStackParamList>,
  navigateTo: RoutesWithoutParams,
) {
  if (navigateTo === APP_ROUTER.Faq || navigateTo === APP_ROUTER.Help) {
    navigation.navigate(APP_ROUTER.Chats, { screen: navigateTo });
    return;
  }
  navigation.navigate(navigateTo);
}

export function useProfileRows({
  navigation,
  copy,
  values,
  financeTemplates,
  actionTemplates,
  logoutTemplate,
  messagesBadgeCount,
  notificationsBadgeCount,
  onLogoutPress,
}: Deps): UseProfileRowsResult {
  const financeRows = useMemo<SettingsActionRowModel[]>(
    () =>
      financeTemplates.map((row) => {
        const navigateTo = row.navigateTo;
        return {
          ...row,
          label: copy.labels[row.labelKey],
          value: row.valueKey ? values[row.valueKey] : undefined,
          onPress: navigateTo ? () => navigateProfileRoute(navigation, navigateTo) : undefined,
        };
      }),
    [copy.labels, financeTemplates, navigation, values],
  );

  const actionRows = useMemo<SettingsActionRowModel[]>(
    () =>
      actionTemplates.map((row) => {
        const navigateTo = row.navigateTo;
        const onPress =
          row.id === 'help'
            ? () => navigation.navigate(APP_ROUTER.Chats, { screen: APP_ROUTER.Faq })
            : navigateTo
              ? () => navigateProfileRoute(navigation, navigateTo)
              : undefined;
        const base: SettingsActionRowModel = {
          ...row,
          label: copy.labels[row.labelKey],
          onPress,
        };
        if (row.id === 'messages') {
          return { ...base, badgeCount: messagesBadgeCount };
        }
        if (row.id === 'notifications') {
          return { ...base, badgeCount: notificationsBadgeCount };
        }
        return base;
      }),
    [actionTemplates, copy.labels, messagesBadgeCount, navigation, notificationsBadgeCount],
  );

  const logoutRows = useMemo<SettingsActionRowModel[]>(
    () => [
      {
        ...logoutTemplate,
        label: copy.labels[logoutTemplate.labelKey],
        onPress: onLogoutPress,
      },
    ],
    [copy.labels, logoutTemplate, onLogoutPress],
  );

  return { financeRows, actionRows, logoutRows };
}

