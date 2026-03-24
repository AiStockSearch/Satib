# RFC: Profile Requisites Screen

**Task ID**: `profile-requisites-screen`  
**Phase**: RESULT (implemented)  
**Last updated**: 2026-03-19

---

## Problem / Goal

Нужно сверстать экран реквизитов компании по макету и встроить его в текущую навигацию `satib`, сохранив стандарты проекта:

- Triple Split для экранов (`connected/screen/index`);
- компонентная декомпозиция с переиспользуемым organism-блоком;
- props-driven контракт для данных реквизитов;
- test coverage через fixture + RNTL + e2e-flow skeleton.

## Scope

### In scope

- Новый props-driven organism:
  - `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.tsx`
  - `satib/components/Organisms/Marketing/MarketingRequisitesBlock/index.ts`
- Новый экран Profile в triple split:
  - `satib/screens/Profile/Profile.connected.tsx`
  - `satib/screens/Profile/Profile.screen.tsx`
  - `satib/screens/Profile/Profile.types.ts`
  - `satib/screens/Profile/components/ProfileContent.tsx`
  - `satib/screens/Profile/index.ts`
- Подключение в навигацию:
  - `satib/navigation/AppNavigator.tsx` (`Profile` импортируется из `@/screens/Profile`)
- Совместимость старого импорта:
  - `satib/screens/ProfileScreen.tsx` (shim re-export)

### Out of scope

- Новый backend/API контракт под реквизиты (данные захардкожены на уровне connected-слоя).
- Полный pixel-perfect по карте (используется существующий `MarketingMapBlock`).
- Полный e2e прогон Maestro в CI (добавлен сценарий-скелет).

---

## Component Contract

### `MarketingRequisitesBlock`

```ts
type MarketingRequisitesRow = {
  label: string;
  value: string;
};

type MarketingRequisitesBlockProps = {
  title: string;
  rows: MarketingRequisitesRow[];
  testID?: string;
};
```

Контракт позволяет:

- переиспользовать блок в других экранах с любым набором реквизитов;
- покрывать edge-cases через fixture/test без завязки на экранную логику.

---

## User Flow

1. Пользователь переходит в таб `Profile`.
2. Видит кнопку `Назад`, блок реквизитов и карту.
3. Может проскроллить до юридического футера.
4. По кнопке `Назад` выполняется:
   - `goBack()` если есть history;
   - fallback `navigate('Home')`, если history отсутствует.

---

## Edge Cases & Acceptance Criteria

### Edge Cases

- `rows=[]` не ломает экран, заголовок блока рендерится.
- Длинные `label/value` корректно отображаются в строках таблицы.
- Дубликаты `label` рендерятся стабильно (ключ `label-index`).
- Открытие `Profile` без history не блокирует UX (fallback в `Home`).

### Acceptance Criteria

- [x] Экран `Profile` работает в Triple Split.
- [x] Реквизиты вынесены в отдельный props-driven organism.
- [x] Навигация `AppNavigator` использует новый экранный entry-point.
- [x] Для organism есть fixture с несколькими состояниями.
- [x] Для organism есть RNTL тесты на рендер и edge-cases.
- [x] Добавлен Maestro flow skeleton для ключевого пути.

---

## Test Plan

### Added artifacts

- `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.fixture.tsx`
- `satib/components/Organisms/Marketing/MarketingRequisitesBlock/MarketingRequisitesBlock.test.tsx`
- `satib/maestro/profile_requisites_flow.yaml`

### Verification

- `pnpm test -- MarketingRequisitesBlock.test.tsx`  
  Result: `PASS` (`1 suite`, `5 tests`).

---

## Risks / Follow-ups

- В блоке используются локальные хардкоженные строки (без i18n extraction) — допустимо для текущего scope, но лучше вынести в локализацию при следующем этапе.
- Карта сейчас стилизованная заглушка `MarketingMapBlock`; при следующем шаге можно заменить на статический image-asset из макета.

