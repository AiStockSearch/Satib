# Vehicle attributes API cascade — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Подключить каскад справочников `vehicle-years` → `vehicle-makes` → `vehicle-models` с явным первым шагом выбора `kind`, заменяя свободный ввод год/марка/модель в `CategoryFilters` и `CreateListing`, согласно [docs/superpowers/specs/2026-04-22-vehicle-attributes-cascade-design.md](../specs/2026-04-22-vehicle-attributes-cascade-design.md).

**Architecture:** Отдельный API-модуль + доменные чистые функции (детектор «транспортной тройки», редьюсер сбросов) + React Query-хук для трёх GET + один UI-блок (`VehicleCascadeBlock`), встраиваемый в обёртку фильтров и в шаг 2 мастера создания объявления. `kind` **не** пишется в `dynamicAttributes` / `draft.characteristics`, пока бэкенд не подтвердит атрибут (дефолт из спеки); год/марка/модель — только в тех же ключах, что уже уходят в поиск и publish.

**Tech Stack:** React Native (Expo), TypeScript, TanStack React Query, Jest, Lingui, существующий `createAuthenticatedAxiosClient`, паттерны `SearchableListModal` / `FilterSelectField`.

---

## Scope Check

Один связный инкремент: клиентские справочники + UI + встраивание в два экрана. Отдельные планы не требуются.

## File Structure (Lock Before Tasks)

| Путь | Назначение |
|------|------------|
| **Create** `satib/api/ads/adsEndpoints.ts` (дополнить) | `getVehicleYearsPath`, `getVehicleMakesPath`, `getVehicleModelsPath` → пути `/ads/attributes/vehicle-*` (база уже `serverApi` через `buildServerApiUrl`). |
| **Create** `satib/api/ads/vehicleAttributes.types.ts` | `VehicleKind`, DTO ответов `items: { value; label }[]`. |
| **Create** `satib/api/ads/vehicleAttributesApi.ts` | `createVehicleAttributesApi` — три метода `get`, query params как в Swagger. |
| **Create** `satib/api/ads/vehicleAttributesQueryKeys.ts` | Фабрики ключей для React Query. |
| **Modify** `satib/api/ads/index.ts` | Реэкспорт API, типов, ключей. |
| **Create** `satib/features/vehicle-attributes/domain/vehicleAttributeKeys.ts` | Константы допустимых ключей года/марки/модели (`year`, `brand`/`make`, `model`) и `pickVehicleFieldKeys(schema)`. |
| **Create** `satib/features/vehicle-attributes/domain/shouldOfferVehicleCascade.ts` | Чистая функция: `DynamicFieldSchema[]` или плоский список ключей → `boolean` (+ опционально allowlist id из конфига). |
| **Create** `satib/features/vehicle-attributes/domain/vehicleCascadeState.ts` | Тип состояния + `vehicleCascadeReducer` / `applyVehicleCascadePatch` со сбросами при смене `kind` / года / марки. |
| **Create** `satib/features/vehicle-attributes/domain/__tests__/vehicleCascadeState.test.ts` | Unit-тесты сбросов. |
| **Create** `satib/features/vehicle-attributes/domain/__tests__/shouldOfferVehicleCascade.test.ts` | Тесты детектора. |
| **Create** `satib/features/vehicle-attributes/hooks/useVehicleAttributesQueries.ts` | Три `useQuery` с `enabled`, вызов `vehicleAttributesApi`. |
| **Create** `satib/features/vehicle-attributes/components/VehicleCascadeBlock.tsx` (+ `styles.ts` при необходимости) | Четыре `FilterSelectField` или аналог + модалки; колбэки наверх. |
| **Modify** `satib/screens/CategoryFilters/CategoryFilters.types.ts` | Пропсы: `showVehicleCascade`, `vehicleKind`, `onVehicleKindChange`, опционально refetch для блока. |
| **Modify** `satib/screens/CategoryFilters/CategoryFilters.wrapper.tsx` | `useState` для `vehicleKind`, вычисление `showVehicleCascade`, сброс при смене листа, фильтрация `effectiveSchema` для динамических строк (исключить ключи тройки). |
| **Modify** `satib/screens/CategoryFilters/CategoryFilters.screen.tsx` | Рендер `VehicleCascadeBlock` над динамической секцией при флаге. |
| **Modify** `satib/screens/CategoryFilters/CategoryFilters.itemRenderers.tsx` | Использовать «урезанную» схему без дублей год/марка/модель при активном каскаде (через контекст рендерера или предварительно отфильтрованный список из wrapper). |
| **Modify** `satib/screens/CreateListing/hooks/buildCreateListingStepProps.ts` (и/или `useCreateListingStepPropsVm.ts`) | Проброс новых пропсов шагу 2: `vehicleKind`, handlers, `showVehicleCascade`, отфильтрованный `schema`. |
| **Modify** `satib/screens/CreateListing/components/CharacteriscticWizard/types.ts` | Расширить пропсы опциональным слотом **или** изменить `WizardStep2.screen.tsx` для композиции блока сверху. |
| **Modify** `satib/screens/CreateListing/steps/WizardStep2/WizardStep2.screen.tsx` | Вертикальный `ScrollView`/`View`: `VehicleCascadeBlock` + `CharacteristicWizard`. |
| **Modify** `satib/screens/CreateListing/flow/CreateListingWizardVmContext.tsx` или локальный state в connector | Хранение `vehicleKind` для шага 2 (предпочтительно локально в `useCreateListingWizardConnector` / отдельный малый хук, без раздувания глобального draft). |
| **Create** `satib/api/ads/vehicleAttributesApi.test.ts` | Мок axios, проверка URL и query string. |
| **Modify** `satib/screens/CategoryFilters/CategoryFilters.fixture.test.tsx` или новый тест | Сценарий: при схеме с `year`+`brand`+`model` показывается блок (по `testID`). |
| **Modify** Lingui каталоги | Строки для `kind`, empty/error (минимальный набор). |

---

### Task 1: Endpoints + типы + vehicleAttributesApi

**Files:**
- Modify: `satib/api/ads/adsEndpoints.ts`
- Create: `satib/api/ads/vehicleAttributes.types.ts`
- Create: `satib/api/ads/vehicleAttributesApi.ts`
- Create: `satib/api/ads/vehicleAttributesApi.test.ts`
- Modify: `satib/api/ads/index.ts`

- [ ] **Step 1: Добавить пути в `adsEndpoints.ts`**

```ts
export function getVehicleYearsPath(): string {
  return '/ads/attributes/vehicle-years';
}
export function getVehicleMakesPath(): string {
  return '/ads/attributes/vehicle-makes';
}
export function getVehicleModelsPath(): string {
  return '/ads/attributes/vehicle-models';
}
```

- [ ] **Step 2: Заполнить `vehicleAttributes.types.ts`**

```ts
export type VehicleKind = 'AUTO' | 'TRUCK' | 'MOTORCYCLE' | 'BOAT';

export type VehicleOptionItemDto = { value: string; label: string };
export type VehicleYearItemDto = { value: number; label: string };

export type VehicleYearsResponseDto = { items: VehicleYearItemDto[] };
export type VehicleOptionsResponseDto = { items: VehicleOptionItemDto[] };
```

- [ ] **Step 3: Реализовать `vehicleAttributesApi.ts`**

Фабрика `createVehicleAttributesApi({ baseUrl? })` с `createAuthenticatedAxiosClient`, три async-метода:

- `getYears(params: { kind: VehicleKind })`
- `getMakes(params: { kind: VehicleKind; year?: number })` — класть `year` в query только если `Number.isFinite`.
- `getModels(params: { kind: VehicleKind; makeName: string; year?: number })` — `encodeURIComponent` не нужен для query-объекта axios, передать строку как есть.

- [ ] **Step 4: Написать падающий тест `vehicleAttributesApi.test.ts`**

Проверка: при вызове `getMakes({ kind: 'AUTO', year: 2020 })` axios `get` вызывается с путём `/ads/attributes/vehicle-makes` и `params: { kind: 'AUTO', year: 2020 }`.

- [ ] **Step 5: Запустить тест (ожидаем FAIL пока мок не подключён или API пустой)**

Run: `pnpm --dir satib test -- vehicleAttributesApi.test.ts --runInBand`  
Expected: FAIL с сообщением о missing export / not a function.

- [ ] **Step 6: Довести реализацию до PASS**

- [ ] **Step 7: Экспорт из `satib/api/ads/index.ts` + commit**

```bash
git add satib/api/ads/adsEndpoints.ts satib/api/ads/vehicleAttributes.types.ts satib/api/ads/vehicleAttributesApi.ts satib/api/ads/vehicleAttributesApi.test.ts satib/api/ads/index.ts
git commit -m "feat(api): vehicle attributes years/makes/models client"
```

---

### Task 2: Домен — детектор каскада и ключи полей

**Files:**
- Create: `satib/features/vehicle-attributes/domain/vehicleAttributeKeys.ts`
- Create: `satib/features/vehicle-attributes/domain/shouldOfferVehicleCascade.ts`
- Create: `satib/features/vehicle-attributes/domain/__tests__/shouldOfferVehicleCascade.test.ts`

- [ ] **Step 1: Failing test — транспортная тройка**

```ts
// shouldOfferVehicleCascade.test.ts
import { shouldOfferVehicleCascadeFromDynamicSchema } from '../shouldOfferVehicleCascade';
import type { DynamicFieldSchema } from '@/screens/CategoryFilters/domain/dynamicAttributesSchema';

it('returns true when year + brand + model keys exist', () => {
  const schema: DynamicFieldSchema[] = [
    { key: 'year', type: 'text', label: 'Год' },
    { key: 'brand', type: 'select', label: 'Марка', options: [] },
    { key: 'model', type: 'text', label: 'Модель' },
  ];
  expect(shouldOfferVehicleCascadeFromDynamicSchema(schema)).toBe(true);
});
```

- [ ] **Step 2: Run test → FAIL**

Run: `pnpm --dir satib test -- shouldOfferVehicleCascade.test.ts --runInBand`

- [ ] **Step 3: Реализация `shouldOfferVehicleCascade.ts`**

Правило: множество ключей содержит `year` И (`brand` ИЛИ `make`) И `model`. Дополнительно экспорт `resolveVehicleFieldKeys(schema)` → `{ yearKey, makeKey, modelKey } | null` если тройка неполная.

- [ ] **Step 4: Тесты для `make` вместо `brand` и negative case**

- [ ] **Step 5: Commit**

```bash
git add satib/features/vehicle-attributes/domain
git commit -m "feat(vehicle-attributes): detect cascade schema keys"
```

---

### Task 3: Домен — редьюсер сбросов каскада

**Files:**
- Create: `satib/features/vehicle-attributes/domain/vehicleCascadeState.ts`
- Create: `satib/features/vehicle-attributes/domain/__tests__/vehicleCascadeState.test.ts`

- [ ] **Step 1: Failing tests на сбросы**

Примеры:

- `setKind` с новым kind → `year/make/model` в payload очистки (undefined).
- `setYear` → очищает make/model.
- `setMake` → очищает model.

Используйте нейтральные ключи `'y'|'m'|'o'` в тесте или реальные константы из `vehicleAttributeKeys`.

- [ ] **Step 2: Реализовать `applyVehicleCascadeAction(prev, action, keys)`** возвращающий `{ nextAttrsPatch, nextKind? }` где `nextAttrsPatch` — частичный объект для merge в `dynamicAttributes` / characteristics.

- [ ] **Step 3: `pnpm --dir satib test -- vehicleCascadeState.test.ts --runInBand` → PASS**

- [ ] **Step 4: Commit**

---

### Task 4: React Query — `useVehicleAttributesQueries`

**Files:**
- Create: `satib/features/vehicle-attributes/hooks/useVehicleAttributesQueries.ts`
- Create: `satib/api/ads/vehicleAttributesQueryKeys.ts`
- Create: `satib/features/vehicle-attributes/hooks/__tests__/useVehicleAttributesQueries.test.tsx` (опционально, если тяжело — тест коллеги на msw в api-слое достаточен на первом этапе; минимум — jest.spyOn queryClient)

Минимальный вариант без RTL: unit-тест только фабрики ключей в `vehicleAttributesQueryKeys.test.ts`.

- [ ] **Step 1: `vehicleAttributesQueryKeys.ts`**

```ts
import type { VehicleKind } from '@/api/ads/vehicleAttributes.types';

export const vehicleYearsQueryKey = (kind: VehicleKind) => ['ads', 'vehicle-years', kind] as const;
export const vehicleMakesQueryKey = (kind: VehicleKind, year?: number) =>
  ['ads', 'vehicle-makes', kind, year ?? 'any'] as const;
export const vehicleModelsQueryKey = (kind: VehicleKind, makeName: string, year?: number) =>
  ['ads', 'vehicle-models', kind, makeName, year ?? 'any'] as const;
```

- [ ] **Step 2: Хук `useVehicleAttributesQueries({ kind, year, makeName })`** три `useQuery`, `enabled`:

- years: `Boolean(kind)`
- makes: `Boolean(kind)` (год опционален по Swagger — не блокировать)
- models: `Boolean(kind && makeName.trim().length > 0)`

- [ ] **Step 3: Singleton экспорт API** — переиспользовать тот же `createVehicleAttributesApi()` что и в тестах, либо импорт из thin wrapper `vehicleAttributesApi` как `favoritesApi`.

- [ ] **Step 4: Тест ключей + commit**

---

### Task 5: UI — `VehicleCascadeBlock`

**Files:**
- Create: `satib/features/vehicle-attributes/components/VehicleCascadeBlock.tsx`
- Create: `satib/features/vehicle-attributes/components/VehicleCascadeBlock.types.ts`
- При необходимости: `VehicleCascadeBlock.styles.ts`

Повторить UX-паттерн фильтров: строки как `FilterSelectField`, по нажатию — существующий `SearchableListModal` с `SearchItem[]` из `items.map(i => ({ id: String(i.value), title: i.label }))` (для года `id: String(i.value)`).

Props (пример):

```ts
export type VehicleCascadeBlockProps = {
  copy: { kindLabel: string; yearLabel: string; makeLabel: string; modelLabel: string; empty: string; retry: string };
  kind: VehicleKind | null;
  year: string;
  make: string;
  model: string;
  onPickKind: (k: VehicleKind) => void;
  onPickYear: (y: string) => void;
  onPickMake: (m: string) => void;
  onPickModel: (m: string) => void;
  yearsLoading: boolean;
  makesLoading: boolean;
  modelsLoading: boolean;
  errorText: string | null;
  onRetry: () => void;
};
```

- [ ] **Step 1: Cosmos fixture (опционально по правилам репо) или минимальный RTL-тест** — не блокер; можно `testID` на корневом View.

- [ ] **Step 2: Реализация блока + Lingui для copy снаружи** (родитель передаёт уже локализованные строки из `vm`).

- [ ] **Step 3: Commit**

---

### Task 6: CategoryFilters — встраивание

**Files:**
- Modify: `satib/screens/CategoryFilters/CategoryFilters.wrapper.tsx`
- Modify: `satib/screens/CategoryFilters/CategoryFilters.screen.tsx`
- Modify: `satib/screens/CategoryFilters/CategoryFilters.types.ts`
- Modify: `satib/screens/CategoryFilters/CategoryFilters.itemRenderers.tsx`
- Modify: `satib/screens/CategoryFilters/utils/categoryFiltersVm.ts` (если нужны подписи для блока)

- [ ] **Step 1: В wrapper вычислить `vehicleKeys = resolveVehicleFieldKeys(effectiveSchema)` и `showVehicleCascade = vehicleKeys != null && shouldOfferVehicleCascadeFromDynamicSchema(effectiveSchema)`**

- [ ] **Step 2: `const schemaForDynamicRows = showVehicleCascade && vehicleKeys ? effectiveSchema.filter(f => !Object.values(vehicleKeys).includes(f.key)) : effectiveSchema`** — передать в контекст рендереров вместо сырого `effectiveSchema`.

- [ ] **Step 3: `useState<VehicleKind | null>(null)` для kind; при смене `leafCategoryId` сбрасывать в `null` и чистить из `dynamicAttributes` ключи `vehicleKeys` через `update({ dynamicAttributes: { ... } })`**

- [ ] **Step 4: При смене kind/year/make применять `applyVehicleCascadeAction` и merge в state**

- [ ] **Step 5: Подключить `useVehicleAttributesQueries` с текущими kind/year/makeValue` (из dynamicAttributes[makeKey])**

- [ ] **Step 6: `CategoryFilters.screen` — вставить `VehicleCascadeBlock` в секцию динамики выше списка** (передать пропсы из wrapper через `vm` расширение).

- [ ] **Step 7: Интеграционный / fixture тест** — обновить существующий fixture: при схеме с тройкой ожидается `testID="vehicle-cascade-root"`.

Run: `pnpm --dir satib test -- CategoryFilters.fixture --runInBand`

- [ ] **Step 8: Commit**

```bash
git commit -m "feat(category-filters): vehicle cascade block wired to dynamic attrs"
```

---

### Task 7: CreateListing — шаг 2

**Files:**
- Modify: `satib/screens/CreateListing/hooks/useCreateListingWizardConnector.tsx`
- Modify: `satib/screens/CreateListing/hooks/buildCreateListingStepProps.ts`
- Modify: `satib/screens/CreateListing/steps/WizardStep2/WizardStep2.screen.tsx`
- Modify: `satib/screens/CreateListing/components/CharacteriscticWizard/types.ts` (если композиция через расширение пропсов)

- [ ] **Step 1: В connector завести `const [vehicleKind, setVehicleKind] = useState<VehicleKind | null>(null)`**

- [ ] **Step 2: Нормализованная схема** — `const normalizedSchema = normalizeCharacteristicsSchema(schemaQuery.data?.schema ?? null)` (функция уже есть в домене), затем `showVehicleCascade` и `filteredSchema` по тому же правилу, что в фильтрах (импорт `shouldOfferVehicleCascade` из feature; избегать циклических импортов — feature не должен импортировать CategoryFilters; детектор должен жить в `features/vehicle-attributes` и принимать `CategoryAttrDto[]` — добавить overload `shouldOfferVehicleCascadeFromCategoryAttrs(attrs: CategoryAttrDto[])` по полю `code`).

- [ ] **Step 3: `buildCreateListingStepProps` — расширить `step2`:**

```ts
step2: {
  ...existing,
  showVehicleCascade,
  vehicleKind,
  onVehicleKindChange: setVehicleKind,
  vehicleCascadeProps: { ... },
  schema: filteredSchema as never,
}
```

- [ ] **Step 4: `WizardStep2Screen` — если `showVehicleCascade`, рендер `VehicleCascadeBlock` + `CharacteristicWizard` с `filteredSchema`**

- [ ] **Step 5: При изменении каскада вызывать `dispatch({ type: 'DRAFT_SET_CHARACTERISTIC', key, value })` для year/make/model; kind только `setVehicleKind`**

- [ ] **Step 6: Тест `CharacteriscticWizard.connected.test.tsx` или новый `WizardStep2` тест** — мок schema с тройкой, проверка что при монтировании виден `vehicle-cascade-root`.

Run: `pnpm --dir satib test -- WizardStep2 --runInBand` (или ближайший существующий файл тестов шага 2).

- [ ] **Step 7: Commit**

```bash
git commit -m "feat(create-listing): vehicle cascade on characteristics step"
```

---

### Task 8: Полировка, поисковые параметры, ручная проверка

**Files:**
- Modify: `satib/screens/CategoryFilters/domain/mapDynamicAttributesToSearchParams.ts` (только если появились служебные ключи — **не добавлять** `kind` в record до согласования с бэком)
- Modify: `docs/superpowers/specs/2026-04-22-vehicle-attributes-cascade-design.md` (если по итогам ручной проверки уточнили контракт `makeName` / ключи)

- [ ] **Step 1: Ручная проверка на dev API** — три GET с реальным токеном; убедиться, что `value`/`label` совпадают с ожиданиями `makeName`.

- [ ] **Step 2: Прогон точечных тестов + `pnpm --dir satib type-check`**

Run: `pnpm --dir satib test --runInBand -- vehicleAttributesApi shouldOfferVehicleCascade vehicleCascadeState CategoryFilters CreateListing`

- [ ] **Step 3: Финальный commit** (если были правки по итогам проверки)

---

## Plan self-review

| Требование спеки | Задача |
|------------------|--------|
| Три GET + DTO | Task 1 |
| Явный `kind` первым, не в draft/search по умолчанию | Task 6–7, примечание Task 8 |
| Сбросы цепочки | Task 3 + использование в 6–7 |
| CategoryFilters → те же dynamicAttributes / search | Task 6 |
| CreateListing → draft.characteristics | Task 7 |
| Видимость по тройке / allowlist | Task 2 (+ optional allowlist в Task 6 — если не добавлен в Task 2, добавить подзадачу: константа `VEHICLE_LEAF_CATEGORY_ALLOWLIST: string[]` в `vehicleAttributeKeys.ts`) |

**Placeholder scan:** явных TBD в шагах нет; allowlist помечен как опциональный усилитель из спеки — добавьте в Task 2 одну константу и тест `leafId in allowlist`, если бэкенд пока не отдаёт тройку в схеме.

**Согласованность имён:** `VehicleKind` в типах API совпадает с Swagger enum.

---

**План сохранён.** Дальше можно исполнять задачами.

**План записан в** `docs/superpowers/plans/2026-04-22-vehicle-attributes-cascade-implementation-plan.md`.

**Два варианта исполнения:**

1. **Subagent-Driven (рекомендуется)** — отдельный субагент на каждую задачу, ревью между задачами, быстрые итерации (навык `subagent-driven-development`).

2. **Inline Execution** — выполнять задачи в этой сессии пакетами с чекпоинтами (навык `executing-plans`).

Какой вариант вам удобнее?
