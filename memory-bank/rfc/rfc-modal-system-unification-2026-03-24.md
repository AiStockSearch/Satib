# RFC: Modal System Unification

## Summary

Унифицировать модальные окна в `satib/components/Modal` через выделение повторяемых UI-блоков в переиспользуемые молекулы, нормализацию типографики и сокращение дублирующихся пропсов, сохранив текущее UX-поведение и совместимость с существующими connected-слоями.

## Business Requirements

- Снизить стоимость поддержки модалок за счет единого набора reusable-компонентов.
- Устранить визуальную фрагментацию (разные размеры шрифта/line-height/отступы) и сделать единообразную типографику.
- Вынести повторяющиеся блоки в молекулы:
  - единый header с заголовком и опциональной кнопкой закрытия;
  - как минимум 3 варианта selection-row:
    - без leading (только label + optional trailing),
    - с иконкой,
    - с аватаром/изображением.
- Сохранить гибкость: кнопка закрытия и часть trailing-элементов должны быть опциональными по месту использования.
- Покрыть новые молекулы автотестами и React Cosmos fixture-сценариями.
- Ввести единый UI-паттерн для пустых и ошибочных состояний в модалках:
  - empty-state (нет данных/элементов),
  - error-state (ошибка загрузки/операции) с понятным текстом и optional retry-action.
- Ввести единый button-contract для модалок:
  - консистентная высота (38/40 по согласованному правилу),
  - единая типографика (жирный текст для primary CTA),
  - единые правила width/padding/radius по типам CTA (primary/secondary/tertiary).
- Добавить общий `ModalAppHeader` (или `ModalHeader`) как reusable-компонент с опциональной close-кнопкой.
- Вынести modal-утилиты и ассеты в единый модульный слой рядом с modal-фичами (без размазывания по screen-файлам).
- Мигрировать иконки в модалках с `expo-symbols` на SVG-компоненты и централизованные exports.

## Non-functional Requirements (NFR)

- Без регрессий текущих пользовательских сценариев открытия/закрытия/выбора в модалках.
- Не увеличивать визуальные размеры текста относительно согласованной типографики проекта.
- Строго `StyleSheet.create`, без inline styles.
- Высокая переиспользуемость API (минимум дублирования контрактов в типах и пропсах).
- Тестируемость: unit coverage для молекул + fixture smoke coverage для модалок.
- UI-консистентность CTA: одинаковая кнопочная сетка и вес текста по всем модалкам.

## Unknowns (Step 1)

- Базовый канон типографики для модалок: определить точные `Typography` variants для title/body/row-label/trailing на шаге scan.
- Формализация empty/error контракта: единый компонент (`ModalState`) или два компонента (`ModalEmptyState`, `ModalErrorState`) — выбрать на step2/step3.

## Initial Scope

- In scope:
  - `satib/components/Modal/*`
  - новые молекулы в `satib/components/Molecules/Modal/*`
  - tests + fixtures для новых молекул и затронутых модалок
- Out of scope:
  - полная переработка `ModalWrapper` runtime-поведения;
  - изменение бизнес-логики конкретных флоу (только UI-композиция и контракт пропсов).

## Open Questions

1. Решено: допускаем controlled visual cleanup ради единообразия (без UX-регрессии и без визуального scale-up типографики).
2. Решено: используем единый контракт `showCloseButton?: boolean` + `closeLabel?: string`.

## Scope & Impact Analysis (Step 2)

### Impacted modules

- Основная зона изменений:
  - `satib/components/Modal/*` (13 screen-компонентов используют `ModalWrapper`).
- Новые shared-компоненты:
  - `satib/components/Molecules/Modal/*` (новый слой для header/option-row/state-block).
- Поддерживающие модули:
  - `satib/components/Typography/*` (нормализация через variants),
  - `satib/wrapper/Modal/*` (интеграционный контракт, без глубокой runtime-переработки),
  - `satib/components/Modal/index.ts` (экспорты типов/компонентов),
  - `satib/components/Modal/*/*.fixture.tsx` и `*.fixture.test.tsx`,
  - `satib/components/Modal/modal-fixtures.smoke.test.tsx`.
  - `satib/components/Modal/*/*.types.ts` (убрать `expo-symbols` типы и заменить на SVG icon contracts),
  - `satib/assets/*` или `satib/components/Modal/assets/*` (единая точка SVG-иконок для модалок),
  - `satib/components/Modal/utils/*` (вынесенные утилиты и mapper-функции).

### Reusable patterns found

- Повторяется close-header паттерн (`closeLabel + closeButton + title`) в нескольких модалках:
  - `SortingModal`, `SearchableListModal`, `ActivePromotionsModal`, `ReviewActionsModal`, `ReviewReportModal`.
- Повторяется list option row паттерн:
  - plain row (`ChatCategoriesModal`),
  - row с иконкой (`ListingActionsModal`, `ReviewActionsModal`),
  - row с аватаром/изображением (`ChatContextActionsModal`),
  - row с trailing count/chevron (`AdvertisementStatusesModal`).
- Уже есть локальный state-блок (`SearchableListModal`), который можно сделать global:
  - empty/error/retry.
- Встречается зависимость на `expo-symbols` (`SymbolView`) в modal-экранах и типах:
  - требуется migration на SVG icons + unified icon API.

### Existing modules to reuse

- `Typography` уже используется во всех screen и подходит как единая точка контроля типографики.
- `ModalTextField` и `SettingsFormCheckboxRow` в `ReviewReportModal` остаются как специализированные молекулы и не конфликтуют с целевыми shared modal-molecules.

### Main migration risks

- Риск поломки `testID` контрактов в integration/smoke тестах при замене разметки.
- Риск поведенческой регрессии close/action callbacks (`onClose`, `onSelect`, `onSubmit`) при унификации API.
- Риск визуальной регрессии (spacing, lineHeight, weight), особенно в mixed-модалках с разными row layouts.
- Риск локального дублирования стилей, если migration пойдет частично и без single source constants.
- Риск неполной миграции иконок (`expo-symbols` + SVG одновременно) и расхождения размеров/цветов.
- Риск фрагментации утилит и ассетов, если не определить один canonical путь.

### Risk mitigation plan

- Сохранять прежние `testID` на этапе миграции (или добавить alias testID временно).
- Внедрять молекулы по приоритетным группам и валидировать после каждой группы через fixtures + targeted tests.
- Зафиксировать токены типографики для modal-title/modal-row/modal-supporting-text до массовой миграции.
- Внедрить shared `ModalState` (`empty/error/retry`) как обязательный паттерн для list-driven модалок.
- Зафиксировать `ModalButton` contract (size/variant/weight) до массового рефактора modal screen.
- Выполнить staged migration `expo-symbols -> SVG` с обновлением типов и snapshot/smoke тестов.

## Data Contracts & Types (Step 3)

### 1) Shared modal UI contracts (new)

```ts
export type ModalHeaderProps = {
  title: string;
  subtitle?: string;
  showCloseButton?: boolean;
  closeLabel?: string;
  onClose?: () => void;
  testIDPrefix?: string;
};

export type ModalButtonSize = 'sm' | 'md'; // sm=38, md=40
export type ModalButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';

export type ModalButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  size?: ModalButtonSize;
  variant?: ModalButtonVariant;
  fullWidth?: boolean;
  testID?: string;
};

export type ModalStateKind = 'empty' | 'error' | 'loading';

export type ModalStateProps = {
  kind: ModalStateKind;
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  testIDPrefix?: string;
};
```

### 2) Shared option row contracts (new)

```ts
export type ModalOptionLeadingType = 'none' | 'icon' | 'avatar' | 'image';

export type ModalOptionLeading =
  | { type: 'none' }
  | { type: 'icon'; icon: React.ReactNode }
  | { type: 'avatar'; avatarText?: string; avatarImage?: ImageSourcePropType }
  | { type: 'image'; image: ImageSourcePropType };

export type ModalOptionItem = {
  id: string;
  label: string;
  subtitle?: string;
  trailingText?: string;
  trailingCount?: number;
  disabled?: boolean;
  destructive?: boolean;
  leading?: ModalOptionLeading;
};
```

### 3) SVG icon contract (migration target)

```ts
export type ModalIconName =
  | 'flag'
  | 'edit'
  | 'deactivate'
  | 'autorenew'
  | 'promotion'
  | 'chat'
  | 'warning';

export type ModalIconProps = {
  size?: number;
  color?: string;
};

export type ModalIconMap = Record<ModalIconName, React.ComponentType<ModalIconProps>>;
```

### 4) Existing type migration map

- `ActivePromotionsModal.types.ts`: `iconName: ComponentProps<typeof SymbolView>['name']` -> `icon: ReactNode` или `iconName: ModalIconName`.
- `ListingActionsModal.types.ts`: `iconName` от `SymbolView` -> `ModalIconName`/`icon`.
- `ReviewActionsModal.types.ts`: literal `iconName` -> `ModalIconName`/`icon`.
- `ChatContextActionsModal.types.ts`: убрать зависимость от `expo-symbols`, заменить `iconName` на `ModalIconName` или `leading.icon`.

### 5) Directory contracts (new)

- `satib/components/Molecules/Modal/`
  - `ModalAppHeader.tsx`
  - `ModalButton.tsx`
  - `ModalButtonRow.tsx`
  - `ModalOptionRow.tsx`
  - `ModalState.tsx`
  - `index.ts`
- `satib/components/Modal/assets/`
  - `icons/*.tsx`
  - `index.ts` (icon map/export)
- `satib/components/Modal/utils/`
  - `modalTypography.ts` (title/body/label/trailing mappings)
  - `modalOptionMappers.ts` (legacy item -> ModalOptionItem)
  - `index.ts`

## Data Flow (Step 3)

1. Connected layer готовит domain данные (`actions/statuses/items`) и прокидывает в screen.
2. Screen адаптирует legacy item shapes в `ModalOptionItem` (через `modalOptionMappers.ts`).
3. `ModalAppHeader` рендерит title/close по `showCloseButton`.
4. `ModalOptionRow` рендерит варианты leading/trailing без знания конкретной модалки.
5. При пустом/ошибочном списке рендерится `ModalState` (`empty/error/loading`).
6. CTA-кнопки рендерятся через `ModalButton`/`ModalButtonRow` с фиксированным size contract.

## Performance & Async budget (Step 3)

- Маппинг legacy->shared items должен быть O(n) и мемоизирован (`useMemo`) для списков.
- Без новых сетевых вызовов в shared molecules (чисто presentational слой).
- Icon rendering: SVG-компоненты импортируются статически через индекс; без runtime `require`.
- Для длинных списков остается `FlatList` там, где уже используется (`SearchableListModal`).

## Edge Cases & Acceptance Criteria (Step 4)

### Edge cases checklist

- **Close behavior**
  - `showCloseButton=false` + `onClose` задан: header не рендерит close, backdrop/swipe-close продолжает работать.
  - `showCloseButton=true` + `onClose` отсутствует: кнопка close не рендерится (защитное поведение), без runtime-crash.
  - `closeLabel` пустой: fallback на дефолтный локализованный label.

- **Action buttons**
  - `ModalButton size='sm'|'md'` всегда держит высоту 38/40 независимо от текста.
  - `disabled` блокирует `onPress` и визуально меняет состояние.
  - длинный label не ломает layout (ellipsis/flex shrink).

- **Option rows**
  - отсутствующий `leading` корректно рендерит plain-row.
  - `avatar` без image и без initials -> fallback символ (`?`) без падения.
  - `trailingCount` и `trailingText` одновременно -> deterministic приоритет (фиксируется в contract).
  - destructive + disabled одновременно -> deterministic style priority.

- **State blocks**
  - `loading` + `error`: error имеет приоритет после завершения loading.
  - `error` без `onRetry`: CTA retry не рендерится.
  - `empty` состояние не конфликтует с `FlatList` footer/loading indicator.

- **SVG migration**
  - неизвестный `ModalIconName` -> fallback icon/placeholder без краша.
  - legacy modal, не мигрированная полностью, не должна тянуть `expo-symbols` в новый shared layer.
  - SVG size/color корректно применяются на dark/light фоне модалки.

- **Testing and fixtures**
  - сохранение текущих `testID` или alias для backward compatibility test suites.
  - все новые молекулы имеют fixture-сценарии: default/edge/error/disabled.
  - aggregated smoke (`modal-fixtures.smoke.test.tsx`) остается green после миграции.

### Degradation strategy

- При частичной миграции допускается hybrid слой через mapper adapters (legacy item -> `ModalOptionItem`) без переписывания connected-логики.
- Если конкретная иконка не готова в SVG на момент миграции, допускается временный fallback на generic icon внутри shared `ModalIcon` (без использования `expo-symbols`).
- Если modal не поддерживает `empty/error` по бизнесу, `ModalState` не рендерится, но API остается доступным для будущей интеграции.

### Observability

- Добавить (или подготовить) единые event names для modal lifecycle:
  - `modal_open`,
  - `modal_close` (`reason`: close_button/backdrop/swipe/action),
  - `modal_action_press` (`action_id`, `variant`),
  - `modal_state_shown` (`state`: empty/error/loading).
- Логи не должны содержать пользовательские чувствительные значения (комментарии, приватные поля и т.п.).

### Acceptance criteria (Definition of Ready for build)

- Созданы и типизированы shared молекулы: `ModalAppHeader`, `ModalButton`, `ModalButtonRow`, `ModalOptionRow`, `ModalState`.
- В production modal screens отсутствует зависимость от `expo-symbols`.
- Кнопочный контракт соблюден во всех мигрированных модалках:
  - `sm=38`, `md=40`,
  - primary CTA с bold weight.
- Для list-driven модалок реализованы unified empty/error состояния.
- Unit tests и fixtures для новых молекул добавлены; modal smoke тесты проходят.
- `testID` backward compatibility подтверждена (через существующие test suites/aliases).

## Step-by-step Execution Plan

1. **Freeze contracts**
   - Зафиксировать public types для `ModalAppHeader`, `ModalButton`, `ModalState`, `ModalOptionItem`, `ModalIconName`.
   - Утвердить deterministic priority rules (из Step 4) и закодировать их в типах/комментариях.

2. **Create shared molecules**
   - Реализовать `satib/components/Molecules/Modal/ModalAppHeader.tsx`.
   - Реализовать `satib/components/Molecules/Modal/ModalButton.tsx` и `ModalButtonRow.tsx`.
   - Реализовать `satib/components/Molecules/Modal/ModalOptionRow.tsx`.
   - Реализовать `satib/components/Molecules/Modal/ModalState.tsx`.
   - Добавить `index.ts` для публичных экспортов.

3. **Create modal assets/utils layer**
   - Добавить `satib/components/Modal/assets/icons/*` и `assets/index.ts`.
   - Добавить `satib/components/Modal/utils/modalTypography.ts`.
   - Добавить `satib/components/Modal/utils/modalOptionMappers.ts`.
   - Добавить `utils/index.ts`.

4. **Migrate icon pipeline**
   - Заменить `SymbolView` usage в production modal screens.
   - Обновить типы modal item-моделей на `ModalIconName | ReactNode`.
   - Добавить fallback-иконку для unknown name.

5. **Refactor modal screens in batches**
   - Batch A: `SortingModal`, `SearchableListModal`, `ChatCategoriesModal`.
   - Batch B: `ChatContextActionsModal`, `ListingActionsModal`, `AdvertisementStatusesModal`.
   - Batch C: `ReviewActionsModal`, `ReviewReportModal`, `ReviewReplyModal`, `ActionModal`, `StatusModal`, `ActivePromotionsModal`.
   - На каждом batch: применить `ModalAppHeader`, `ModalOptionRow`/`ModalState`, `ModalButton`.

6. **Normalize props API**
   - Выровнять `onClose/onSelect/onSubmit` naming.
   - Ввести/применить `showCloseButton?: boolean`, `closeLabel?: string`.
   - Сохранить backward compatibility через aliases/shims, где необходимо.

7. **Testing and fixtures**
   - Unit tests для всех новых молекул (normal + edge + error).
   - Обновить/добавить fixture-матрицы для молекул и затронутых модалок.
   - Обновить `modal-fixtures.smoke.test.tsx` и подтвердить green.

8. **Validation and documentation**
   - Прогнать таргетные `pnpm test` по modal suite + smoke.
   - Проверить lints по измененным путям.
   - Синхронизировать `memory-bank/tasks.md`, `activeContext.md`, `progress.md`.

## Test Plan

- Unit:
  - `ModalAppHeader`: close visibility/fallback labels/callback safety.
  - `ModalButton`: sizes 38/40, disabled handling, variants.
  - `ModalOptionRow`: all leading modes + state priorities.
  - `ModalState`: empty/error/loading + retry branch.
- Integration:
  - Callback chain в ключевых модалках (`onClose`, `onSelect`, `onSubmit`).
  - `testID` backward compatibility.
  - SVG icon fallback behavior.
- Regression:
  - `satib/components/Modal/modal-fixtures.smoke.test.tsx`.
  - Focused suites модалок после каждого batch.

## Sync Update (2026-03-24): SearchableListModal Follow-up

### Context

После основного rollout выявлены runtime UX-проблемы в `SearchableListModal` на длинных списках при активной клавиатуре:
- header/search блок уезжал вверх (вплоть до unsafe области);
- последние 1-2 элемента списка визуально обрезались;
- в `multi` режиме отсутствовала ожидаемая regrouping-логика.

### Implemented changes

- Keyboard/viewport stabilization:
  - в `wrapper/Modal` убрана конфликтующая двойная компенсация клавиатуры;
  - в `wrapper.gesture` добавлен safe-area aware clamp для vertical lift bottom-sheet.
- List viewport hardening:
  - `FlatList` оставлен единственной scrollable областью;
  - добавлен адаптивный `maxHeight` и увеличен нижний `contentContainer` padding для keyboard-case.
- Multi-select regrouping:
  - для `mode='multi'` выбранные элементы поднимаются вверх;
  - добавлены секции `Выбрано` / `Не выбрано`;
  - исходный порядок внутри групп сохраняется.

### Validation

- `SearchableListModal.fixture.test.tsx` — green.
- `wrapper/Modal/wrapper.modal.test.tsx` — green.
- `components/Modal/modal-fixtures.smoke.test.tsx` — green.
- `ReadLints` по затронутым путям — без новых ошибок.

### Remaining follow-up

- Callback-focused edge coverage (из follow-up microtasks `M7`) оставлен pending как отдельный targeted pass:
  - проверить неизменность payload/семантики `onChangeSelection`/`onSubmitSelection` в regrouped multi-mode при всех edge-cases.
