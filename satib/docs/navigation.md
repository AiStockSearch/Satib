# Навигация (React Navigation)

В проекте **не используется Expo Router**. Навигация построена на **React Navigation**:

- Корневой стек: `navigation/RootNavigator.tsx`
- Ветка Auth: `navigation/AuthNavigator.tsx`
- Ветка App: `navigation/AppNavigator.tsx` (табы + Details)
- Модалки: `Modal` в корневом стеке

## Pixel Perfect (React Cosmos)

Для изолированной разработки компонентов (fixtures) и Pixel Perfect см. `docs/pixel-perfect-cosmos.md`.

## Типы маршрутов

Типы параметров определены в `navigation/types.ts`:

- `RootStackParamList` — `Auth | App | Modal`
- `AuthStackParamList` — `SignIn`
- `AppStackParamList` — `RootTabs | Details`
- `RootTabsParamList` — `TabOne | TabTwo`

## Пример 1: navigate c параметрами через `route.params`

Из `TabOne` открываем `Details`:

- `TabOneScreen` вызывает `navigation.navigate('Details', { itemId: '42', title: 'Из Tab One' })`
- В `DetailsScreen` читаем параметры через `route.params`

## Пример 2: обновление параметров через `setParams`

В `DetailsScreen` по нажатию кнопки:

```ts
navigation.setParams({ title: '...' });
```

и, например, обновляем заголовок:

```ts
navigation.setOptions({ title });
```

## Пример 3: открыть модалку (Root Modal) из вложенного навигатора

Из табов (`RootTabsNavigator`) открываем `Modal` в корневом стеке:

- `navigation.getParent()?.navigate('Modal', { from: 'tab-one' })`

Параметры модалки типизированы как:

```ts
Modal: { from?: 'tab-one' | 'tab-two' } | undefined
```
