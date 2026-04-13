import type { I18n } from '@lingui/core';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { forwardRef, memo, useEffect, useImperativeHandle, useMemo, useState } from 'react';

import { APP_ROUTER } from '@/constants/ROUTER';
import { useFavoritePinnedCount } from '@/features/favorites';

import type { AppBottomTabsRef, AppTabKey } from './AppBottomTabs.types';
import { AppBottomTabsView } from './AppBottomTabs.view';

/** Без Intl.PluralRules: в RN/Hermes API часто отсутствует → runtime crash. */
type PinnedPluralCategory = 'one' | 'few' | 'many' | 'other';

function ruPinnedPluralCategory(count: number): PinnedPluralCategory {
  const n = Math.abs(Math.trunc(count));
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'one';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'few';
  return 'many';
}

function defaultPinnedPluralCategory(count: number): PinnedPluralCategory {
  return Math.abs(Math.trunc(count)) === 1 ? 'one' : 'other';
}

function pinnedListingsPluralCategory(locale: string, count: number): PinnedPluralCategory {
  const base = locale.split(/[-_/]/)[0]?.toLowerCase() ?? 'en';
  if (base === 'ru') return ruPinnedPluralCategory(count);
  return defaultPinnedPluralCategory(count);
}

function favoritesPinnedAccessibilityLabel(i18n: I18n, count: number) {
  const category = pinnedListingsPluralCategory(i18n.locale || 'ru', count);
  switch (category) {
    case 'one':
      return i18n._(t`В избранном ${count} объявление`);
    case 'few':
      return i18n._(t`В избранном ${count} объявления`);
    case 'many':
      return i18n._(t`В избранном ${count} объявлений`);
    case 'other':
    default:
      return i18n._(t`В избранном ${count} объявлений`);
  }
}

export type AppBottomTabsProps = {
  activeTab?: AppTabKey;
  onTabPress: (tab: AppTabKey) => void;
  onTabLongPress?: (tab: AppTabKey) => void;
  onCtaPress: () => void;
  unreadChats?: boolean;
  visible?: boolean;
  testID?: string;
};

export const AppBottomTabs = memo(
  forwardRef<AppBottomTabsRef, AppBottomTabsProps>(function AppBottomTabs(
    {
      activeTab: activeTabProp,
      onTabPress,
      onTabLongPress,
      onCtaPress,
      unreadChats,
      visible = true,
      testID,
    },
    ref
  ) {
    const { i18n } = useLingui();
    const ctaAccessibilityLabel = i18n._(t`Разместить объявление`);
    const favoritesPinnedCount = useFavoritePinnedCount();
    const [visibleState, setVisibleState] = useState(visible);

    const favoritesIconBadge = useMemo(() => {
      if (favoritesPinnedCount <= 0) return undefined;
      const count = favoritesPinnedCount;
      return {
        kind: 'count' as const,
        count,
        accessibilityLabel: favoritesPinnedAccessibilityLabel(i18n, count),
      };
    }, [favoritesPinnedCount, i18n]);

    const chatsIconBadge = useMemo(
      () =>
        unreadChats === true
          ? { kind: 'dot' as const, accessibilityLabel: i18n._(t`Чаты, новые сообщения`) }
          : undefined,
      [i18n, unreadChats]
    );

    useEffect(() => {
      setVisibleState(visible);
    }, [visible]);

    useImperativeHandle(
      ref,
      () => ({
        setActiveTab: (tab: AppTabKey) => onTabPress(tab),
        setVisible: (nextVisible: boolean) => setVisibleState(nextVisible),
      }),
      [onTabPress]
    );

    return (
      <AppBottomTabsView
        activeTab={activeTabProp ?? APP_ROUTER.Home}
        onTabPress={onTabPress}
        onTabLongPress={onTabLongPress}
        onCtaPress={onCtaPress}
        ctaAccessibilityLabel={ctaAccessibilityLabel}
        chatsIconBadge={chatsIconBadge}
        favoritesIconBadge={favoritesIconBadge}
        visible={visibleState}
        testID={testID}
      />
    );
  })
);
