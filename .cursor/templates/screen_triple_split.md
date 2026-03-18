# Template: Triple Split Screen (index / connected / screen)

> Универсальный шаблон экрана в стиле Carelink (Triple Split) для Expo Router.

## 1. Файлы и маршрутизация

- `app/[route]/index.ts`
- `screen/[feature]/[Name].connected.tsx`
- `screen/[feature]/[Name].screen.tsx`

Где:

- `[route]` — файл маршрута Expo Router (`profile`, `settings`, `onboarding/complete` и т.п.).
- `[feature]` — логическая область (например, `profile`, `settings`, `onboarding`).
- `[Name]` — PascalCase-имя экрана (например, `ManageMembers`, `Settings`, `OnboardingComplete`).

### 1.1. index.ts (маршрут)

```ts
// app/profile/index.ts
import { Stack } from 'expo-router';
import ProfileConnected from '@/screen/profile/Profile.connected';

export default function ProfileRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <ProfileConnected />
    </>
  );
}
```

## 2. Connected-слой: данные и логика

Основные обязанности Connected:

- загрузка данных (RTK Query, hooks, context, services);
- локальный UI-state (поиск, выбранный элемент, видимость модалок/шитов);
- подготовка удобных для View моделей (`ActiveItem`, `PendingItem` и т.п.);
- локализация (Lingui: `t`/`Trans`) — строки передаются в View уже готовыми.

### 2.1. Структура Connected

```ts
// screen/[feature]/[Name].connected.tsx
import { useRouter } from 'expo-router';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react/macro';
import { useEffect, useMemo, useState } from 'react';

import { [Name]Screen } from './[Name].screen';
import type { [Name]Section, ActiveItem, PendingItem } from './types';
import { useGetSomethingQuery } from '@/store/api';

export default function [Name]Connected() {
  const { t } = useLingui();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');

  const { data, isLoading } = useGetSomethingQuery();

  const activeItems: ActiveItem[] =
    data?.active.map((item) => ({
      id: item.id,
      name: item.title,
      // ...прочие поля
    })) ?? [];

  const pendingItems: PendingItem[] =
    data?.pending.map((item) => ({
      id: item.id,
      name: item.title,
      subtitle: item.subtitle ?? '',
    })) ?? [];

  const sections: [Name]Section[] = useMemo(() => {
    const q = searchValue.trim().toLowerCase();
    const filterBySearch = <T extends { name: string }>(items: T[]): T[] =>
      q ? items.filter((i) => i.name.toLowerCase().includes(q)) : items;

    const active = filterBySearch(activeItems);
    const pending = filterBySearch(pendingItems);

    return [
      { title: t(msg`Active`), data: active, isActive: true },
      { title: t(msg`Pending`), data: pending, isActive: false },
    ].filter((s) => s.data.length > 0) as [Name]Section[];
  }, [activeItems, pendingItems, searchValue, t]);

  const onBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)' as never);
  };

  const handleItemPress = (item: ActiveItem) => {
    // навигация/действие
  };

  return (
    <[Name]Screen
      title={t(msg`Screen title`)}
      subtitle={t(msg`Subtitle`)}
      searchPlaceholder={t(msg`Search...`)}
      searchValue={searchValue}
      onSearchChange={setSearchValue}
      sections={sections}
      onBack={onBack}
      onItemPress={handleItemPress}
      isLoading={isLoading}
    />
  );
}
```

## 3. Screen-слой: чистый View

Обязанности:

- верстка, layout, вызовы компонентов из `@/components` и локальных `components`;
- никакой бизнес-логики, только визуальное поведение;
- **запрещено** объявлять inline-компоненты для `renderItem` и т.п. — выносить в отдельные файлы.

### 3.1. Screen пример

```ts
// screen/[feature]/[Name].screen.tsx
import { SectionList, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { surface, neutral } from '@/constants/colors';
import { ActiveItemCard, PendingItemCard } from '@/components/members';
import type { ActiveItem, PendingItem, [Name]Section } from './types';

export type [Name]ScreenProps = {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  sections: [Name]Section[];
  onBack: () => void;
  onItemPress?: (item: ActiveItem) => void;
  onPendingPress?: (item: PendingItem) => void;
  isLoading?: boolean;
};

export function [Name]Screen({
  title,
  subtitle,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  sections,
  onBack,
  onItemPress,
  onPendingPress,
}: [Name]ScreenProps) {
  const insets = useSafeAreaInsets();

  const renderItem = ({ item, section }: { item: ActiveItem | PendingItem; section: [Name]Section }) => {
    if (section.isActive) {
      return (
        <ActiveItemCard
          item={item as ActiveItem}
          onPress={onItemPress}
        />
      );
    }
    return (
      <PendingItemCard
        item={item as PendingItem}
        onPress={onPendingPress}
      />
    );
  };

  const keyExtractor = (item: ActiveItem | PendingItem) => item.id;

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections as any}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />

      {/* Header: title, back, search, sticky background и т.п. */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <ThemedText style={styles.headerTitle} lightColor={neutral.white} darkColor={neutral.white}>
          {title}
        </ThemedText>
        <ThemedText style={styles.headerSubtitle} lightColor="rgba(255,255,255,0.6)" darkColor="rgba(255,255,255,0.6)">
          {subtitle}
        </ThemedText>

        <View style={styles.searchWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder={searchPlaceholder}
            placeholderTextColor="rgba(255,255,255,0.3)"
            value={searchValue}
            onChangeText={onSearchChange}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: surface.dark,
  },
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 20,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: 'rgba(16, 26, 34, 0.3)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  searchWrap: {
    marginTop: 12,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: neutral.white,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 120, // компенсирует высоту header
  },
});
```

## 4. Checklist (Definition of Done)

- [ ] Есть три файла: `index.ts`, `[Name].connected.tsx`, `[Name].screen.tsx`.
- [ ] В Connected-слое сосредоточены данные и логика (RTK Query, hooks, Lingui).
- [ ] В Screen-слое только верстка и компоненты; inline-компоненты (renderItem и т.п.) вынесены в отдельные файлы.
- [ ] Списки реализованы через FlatList/SectionList с `keyExtractor` и, при необходимости, `memo` для элементов.
- [ ] Стили только через `StyleSheet.create`, цвета/отступы из `constants/colors`.
- [ ] Все текстовые ресурсы приходят из Connected-слоя локализованными (Lingui).

---

## 5. Вариант: экран по id из params (один субъект)

Для экрана, который показывает **одну сущность по id** из маршрута (например профиль контакта `app/(family)/[id].tsx`):

- **Маршрут:** `app/(group)/[id].tsx` → рендер Connected; при необходимости `app/(group)/_layout.tsx` (Stack).
- **Connected:** id из `useLocalSearchParams()`; т.к. Expo Router может отдать `id` как `string | string[]`, нормализовать в строку (например хелпер `ensureString(id)`). Запрос к API выполнять с **`skip: !id`**, чтобы не дергать API до появления id.
- **Ошибки:** в View передавать **одну строку** `errorMessage` (404 «не найден», общая ошибка загрузки); типизацию ошибки RTK Query (status, data.message) делать в Connected. Не передавать сырой `error` в Screen (см. carelink-playbook §6.9).

### 5.1. Пример Connected (экран по id)

```ts
// screen/profile/MemberProfile.connected.tsx
import { useGetMemberProfileQuery } from '@/store/api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react/macro';
import { MemberProfileScreen } from './MemberProfile.screen';

function ensureString(id: string | string[] | undefined): string | undefined {
  if (id == null) return undefined;
  return Array.isArray(id) ? id[0] : id;
}

export default function MemberProfileConnected() {
  const { i18n } = useLingui();
  const router = useRouter();
  const rawId = useLocalSearchParams<{ id?: string }>().id;
  const id = useMemo(() => ensureString(rawId), [rawId]);

  const { data, isLoading, isError, error } = useGetMemberProfileQuery(id!, {
    skip: !id,
  });

  const onBack = () => router.back();

  const notFoundMessage = i18n._(msg`Пользователь не найден`);
  const err = isError && error ? (error as { status?: number; data?: { message?: string } }) : null;
  const errorMessage = err?.status === 404
    ? notFoundMessage
    : err
      ? (typeof err.data?.message === 'string' ? err.data.message : i18n._(msg`Ошибка загрузки профиля`))
      : null;

  return (
    <MemberProfileScreen
      fullName={data?.fullName ?? ''}
      avatarUri={data?.avatarUrl}
      initials={data?.initials}
      isLoading={isLoading}
      errorMessage={errorMessage ?? undefined}
      onBack={onBack}
      youLabel={i18n._(msg`Это вы`)}
      loadingLabel={i18n._(msg`Загрузка...`)}
      loveTankLabel={i18n._(msg`Love Tank`)}
    />
  );
}
```

### 5.2. Чеклист для экрана по id

- [ ] `useLocalSearchParams()` для id; нормализация в строку (ensureString или аналог).
- [ ] RTK Query (или аналог) с **`skip: !id`**.
- [ ] В Screen передаётся `errorMessage?: string`, не сырой error.
- [ ] Маршрут: при отсутствии группы — создать `_layout.tsx` и `[id].tsx`.

