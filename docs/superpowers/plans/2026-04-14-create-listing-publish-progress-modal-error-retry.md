# Create Listing — модалка прогресса публикации: ошибка, источник, Закрыть / Повторить

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** В режиме `publishRun` после сбоя показывать сводку ошибки (этап, текст, HTTP, намерение create/update, источник сервер/сеть/проверка), явные кнопки «Закрыть» и «Повторить» с умной маршрутизацией retry, согласованность с тапом по фону; при повторной полной отправке — строка в журнале пайплайна.

**Architecture:** Классификация источника ошибки и сохранение в Redux-like publish state (`CreateListingFlowProvider`) при каждом `PUBLISH_FAIL`, чтобы UI не угадывал по строке. View-модалка остаётся «глупой»: только пропсы. VM (`useCreateListingStepPropsVm`) собирает строки через `useCreateListingCustomText`, вызывает `publish` / `retryFailed` и при полном retry эмитит новое доменное событие пайплайна.

**Tech stack:** React Native (Expo), TypeScript, Lingui (`t` / `i18n._`), Jest + RNTL, axios (классификация сети), существующие `usePublishListing`, `PublishListingProgressModalScreen`.

**Spec:** `docs/superpowers/specs/2026-04-14-create-listing-publish-progress-modal-error-retry-design.md`

---

## Карта файлов

| Файл | Ответственность |
|------|-----------------|
| `satib/screens/CreateListing/domain/classifyListingPublishFailureSource.ts` | Чистая функция: `persistHttpStatus`, опционально `err` → `'server' \| 'network' \| 'validation'`. |
| `satib/screens/CreateListing/domain/classifyListingPublishFailureSource.test.ts` | Table-driven тесты классификатора. |
| `satib/screens/CreateListing/domain/publishEvents/publishPipelineEvent.ts` | Новый union-вариант события «полный повтор публикации». |
| `satib/screens/CreateListing/domain/publishEvents/pipelineEventToLogEntry.ts` | Маппинг нового события → `PublishLogEntry`. |
| `satib/screens/CreateListing/flow/CreateListingFlowProvider.tsx` | Расширить `CreateListingPublishState`, `PUBLISH_FAIL`, reducer. |
| `satib/screens/CreateListing/hooks/usePublishListing.ts` | Все `PUBLISH_FAIL` + `emit` полного retry; экспорт `canRetryFailedMedia`. |
| `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts` | Сводка ошибки, `onRetryPublish`, пропсы модалки, вызов `emit` перед `publish()` при полном retry. |
| `satib/screens/CreateListing/hooks/useCreateListingCustomText.ts` | Лейблы кнопок, источник, этап, intent, новая строка лога. |
| `satib/screens/CreateListing/domain/publishEvents` (при необходимости) | Экспорт типа источника из index, если удобно. |
| `satib/screens/CreateListing/CreateListing.types.ts` | Новые поля view props для модалки. |
| `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.types.ts` | Тип сводки + колбэки футера. |
| `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.screen.tsx` | UI: сводка + футер + единый `onRequestClose`. |
| `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.styles.ts` | Стили блока сводки и футера. |
| `satib/screens/CreateListing/CreateListing.screen.tsx` | Прокинуть новые пропсы. |
| `satib/screens/CreateListing/flow/CreateListingStepShell.tsx` | Прокинуть те же пропсы. |
| `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.test.tsx` | Обновить мок `ModalWrapper`, новые кейсы. |
| `satib/locales/*.po` (или команды extract) | Новые строки Lingui. |

---

### Task 1: Классификатор источника ошибки + тесты

**Files:**

- Create: `satib/screens/CreateListing/domain/classifyListingPublishFailureSource.ts`
- Create: `satib/screens/CreateListing/domain/classifyListingPublishFailureSource.test.ts`

- [ ] **Step 1: Добавить тип и функцию**

```typescript
// satib/screens/CreateListing/domain/classifyListingPublishFailureSource.ts
import axios from 'axios';

export type ListingPublishFailureSource = 'server' | 'network' | 'validation';

/**
 * Согласно spec: сервер при известном HTTP; сеть при axios без response;
 * иначе проверка данных / клиентская блокировка.
 */
export function classifyListingPublishFailureSource(input: {
  persistHttpStatus: number | null;
  err?: unknown;
}): ListingPublishFailureSource {
  if (input.persistHttpStatus != null) {
    return 'server';
  }

  const e = input.err;
  if (axios.isAxiosError(e) && e.response == null) {
    return 'network';
  }

  return 'validation';
}
```

- [ ] **Step 2: Написать падающие тесты**

```typescript
// satib/screens/CreateListing/domain/classifyListingPublishFailureSource.test.ts
import axios from 'axios';

import {
  classifyListingPublishFailureSource,
  type ListingPublishFailureSource,
} from './classifyListingPublishFailureSource';

function axNoResponse(): unknown {
  const e = new Error('Network Error');
  return Object.assign(e, { isAxiosError: true, response: undefined });
}

function axWithResponse(status: number): unknown {
  return { isAxiosError: true, response: { status, data: {} } };
}

describe('classifyListingPublishFailureSource', () => {
  const cases: Array<{
    name: string;
    input: { persistHttpStatus: number | null; err?: unknown };
    want: ListingPublishFailureSource;
  }> = [
    { name: 'HTTP 422', input: { persistHttpStatus: 422 }, want: 'server' },
    { name: 'HTTP 0 null with no err', input: { persistHttpStatus: null }, want: 'validation' },
    {
      name: 'axios no response',
      input: { persistHttpStatus: null, err: axNoResponse() },
      want: 'network',
    },
    {
      name: 'axios with response but persist status null — treat as server',
      input: { persistHttpStatus: null, err: axWithResponse(500) },
      want: 'server',
    },
  ];

  it.each(cases)('$name', ({ input, want }) => {
    expect(classifyListingPublishFailureSource(input)).toBe(want);
  });
});
```

Для кейса «axios with response + persist null → server» **сначала** зафиксируйте ожидаемое поведение в тесте: если функция пока возвращает `validation`, тест должен падать; затем доработайте реализацию:

```typescript
if (axios.isAxiosError(e) && typeof e.response?.status === 'number') {
  return 'server';
}
if (axios.isAxiosError(e) && e.response == null) {
  return 'network';
}
```

(Вставьте эти две ветки **перед** `return 'validation'`.)

- [ ] **Step 3: Запустить тесты**

Run: `pnpm --dir satib test -- screens/CreateListing/domain/classifyListingPublishFailureSource.test.ts`

Expected: все тесты PASS.

- [ ] **Step 4: Коммит**

```bash
git add satib/screens/CreateListing/domain/classifyListingPublishFailureSource.ts satib/screens/CreateListing/domain/classifyListingPublishFailureSource.test.ts
git commit -m "feat(create-listing): classify publish failure source for error modal"
```

---

### Task 2: Состояние публикации — хранить `failureSource`

**Files:**

- Modify: `satib/screens/CreateListing/flow/CreateListingFlowProvider.tsx`

- [ ] **Step 1: Расширить типы и reducer**

Импорт: `import type { ListingPublishFailureSource } from '../domain/classifyListingPublishFailureSource';`

```typescript
export type CreateListingPublishState = {
  status: PublishStatus;
  errorMessage: string | null;
  persistHttpStatus: number | null;
  /** Источник ошибки для UI; null если не failed или после reset. */
  failureSource: ListingPublishFailureSource | null;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
  failedById: Record<LocalMediaItemId, string>;
};

type CreateListingPublishAction =
  | { type: 'PUBLISH_RESET' }
  | { type: 'PUBLISH_START' }
  | {
      type: 'PUBLISH_FAIL';
      message: string;
      persistHttpStatus?: number | null;
      failureSource: ListingPublishFailureSource;
      err?: unknown;
    }
  | { type: 'PUBLISH_SUCCESS' }
  // ... остальное без изменений
```

В `PUBLISH_RESET` / `PUBLISH_START` / `PUBLISH_SUCCESS`: `failureSource: null`.

В `PUBLISH_FAIL`: сохранять `failureSource: action.failureSource` (поле `err` в state **не** кладём — только для классификации в dispatch-месте, если решите передавать в action и не хранить: тогда уберите `err` из action после вызова `classifyListingPublishFailureSource`).

Начальное состояние `useReducer`: добавить `failureSource: null`.

- [ ] **Step 2: `pnpm --dir satib type-check`**

Expected: ошибки только в `usePublishListing.ts` (следующий таск их исправит).

- [ ] **Step 3: Коммит**

```bash
git add satib/screens/CreateListing/flow/CreateListingFlowProvider.tsx
git commit -m "feat(create-listing): store publish failureSource in flow state"
```

---

### Task 3: Все `PUBLISH_FAIL` + `canRetryFailedMedia` в `usePublishListing`

**Files:**

- Modify: `satib/screens/CreateListing/hooks/usePublishListing.ts`

- [ ] **Step 1: Импорт классификатора**

```typescript
import {
  classifyListingPublishFailureSource,
  type ListingPublishFailureSource,
} from '../domain/classifyListingPublishFailureSource';
```

Вспомогательная функция внутри файла (чтобы не дублировать):

```typescript
function failPayload(message: string, persistHttpStatus: number | null | undefined, err?: unknown) {
  const status = persistHttpStatus ?? null;
  const failureSource: ListingPublishFailureSource = classifyListingPublishFailureSource({
    persistHttpStatus: status,
    err,
  });
  return { type: 'PUBLISH_FAIL' as const, message, persistHttpStatus: status, failureSource };
}
```

- [ ] **Step 2: Заменить каждый `dispatch({ type: 'PUBLISH_FAIL', ... })`**

Примеры (подставьте реальные переменные из веток):

```typescript
dispatch(failPayload('missing_uploader', null));
dispatch(failPayload(persistResult.reason, null));
dispatch(failPayload(parsed.message, parsed.status, persistResult.error));
dispatch(failPayload('upload_failed', null)); // blocked_unsupported — без err → validation
```

Для веток, где есть исходная ошибка сети/axios с `mediaResult` / внутренний catch — передавайте `err` в `failPayload`.

- [ ] **Step 3: Экспорт `canRetryFailedMedia`**

```typescript
const canRetryFailedMedia = useMemo(() => {
  if (!uploadOne) return false;
  return Object.keys(publishState.failedById).length > 0;
}, [uploadOne, publishState.failedById]);

return {
  state: publishState,
  publish,
  retryFailed,
  reset,
  isLocked: publishState.status === 'uploading',
  canRetryFailedMedia,
};
```

- [ ] **Step 4: Тесты хука (если есть) или интеграционный тест позже**

Минимум: `pnpm --dir satib type-check` должен быть зелёным.

- [ ] **Step 5: Коммит**

```bash
git add satib/screens/CreateListing/hooks/usePublishListing.ts
git commit -m "feat(create-listing): attach failureSource to PUBLISH_FAIL and expose canRetryFailedMedia"
```

---

### Task 4: Событие пайплайна «полный повтор публикации»

**Files:**

- Modify: `satib/screens/CreateListing/domain/publishEvents/publishPipelineEvent.ts`
- Modify: `satib/screens/CreateListing/domain/publishEvents/pipelineEventToLogEntry.ts`
- Modify: `satib/screens/CreateListing/hooks/useCreateListingCustomText.ts` (ветка `formatLogLine`)

- [ ] **Step 1: Добавить union-вариант**

```typescript
// publishPipelineEvent.ts — добавить к union:
| { type: 'publish_full_retry_started' };
```

- [ ] **Step 2: Маппинг в журнал**

```typescript
// pipelineEventToLogEntry.ts
case 'publish_full_retry_started':
  return {
    id,
    kind: 'info',
    messageKey: 'listing.publishLog.publish_full_retry_started',
    messageParams: {},
  };
```

- [ ] **Step 3: Строка в Lingui в useCreateListingCustomText**

В `formatLogLine` добавьте `case 'listing.publishLog.publish_full_retry_started': return i18n._(t`Повторная отправка объявления…`);`

- [ ] **Step 4: Коммит**

```bash
git add satib/screens/CreateListing/domain/publishEvents/publishPipelineEvent.ts satib/screens/CreateListing/domain/publishEvents/pipelineEventToLogEntry.ts satib/screens/CreateListing/hooks/useCreateListingCustomText.ts
git commit -m "feat(create-listing): publish pipeline event for full retry log line"
```

После правок строк: `pnpm --dir satib exec lingui extract` / `compile` — по принятому в репо процессу (см. `package.json`).

---

### Task 5: VM — сводка, retry, пропсы

**Files:**

- Modify: `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts`
- Modify: `satib/screens/CreateListing/CreateListing.types.ts`

- [ ] **Step 1: Тип сводки в `CreateListing.types.ts`**

```typescript
export type PublishProgressErrorSummaryVm = {
  stageLabel: string;
  message: string;
  httpLine: string | null;
  intentLabel: string | null;
  sourceLabel: string;
} | null;
```

Добавьте к `CreateListingViewProps`:

```typescript
publishProgressModalErrorSummary: PublishProgressErrorSummaryVm;
publishProgressModalShowRunFooter: boolean;
publishProgressModalCloseLabel: string;
publishProgressModalRetryLabel: string;
onPublishProgressModalClose: () => void;
onPublishProgressModalRetry: () => void;
```

- [ ] **Step 2: В `useCreateListingCustomText` добавить хелперы**

- `publishProgressModal.errorSourceServer`, `.errorSourceNetwork`, `.errorSourceValidation`
- `publishProgressModal.stageMedia`, `.stagePersist`, `.stageValidation` (или маппинг от `messageKey` последней error-записи в `publishModal.log`)
- `publishProgressModal.retryLabel`, `publishProgressModal.closeLabel`
- `intentCreateLabel` / `intentUpdateLabel` для сводки

Логика **этапа**: пройти `publishModal.log` с конца, найти последнюю запись с `kind === 'error'` и по `messageKey` выбрать этап; если не найдено — по `failureSource` и `persistHttpStatus` fallback «Сохранение» / «Медиа».

Логика **intent**: из `flowOpts` (`edit`/`republish` + `sourceAdId` → update) иначе create; согласовать с текстами confirm.

Логика **sourceLabel**: `publishVm.state.failureSource` → одна из трёх строк copy.

**httpLine:** если `persistHttpStatus != null`, `i18n._(t`HTTP {code}`, { code: publishVm.state.persistHttpStatus })` иначе `null`.

- [ ] **Step 3: `useMemo` для `publishProgressModalErrorSummary`**

Возвращать `null`, если `publishModal.phase !== 'publishRun' || publishVm.state.status !== 'failed'`.

- [ ] **Step 4: `onPublishProgressModalRetry`**

```typescript
const onPublishProgressModalRetry = useCallback(() => {
  if (publishVm.state.status !== 'failed') return;
  if (publishVm.canRetryFailedMedia) {
    void publishVm.retryFailed();
    return;
  }
  handlePublishEvent({ type: 'publish_full_retry_started' });
  queueMicrotask(() => {
    void publishVm.publish();
  });
}, [publishVm, handlePublishEvent]);
```

**Важно:** перед полным retry **не** вызывать `publishVm.reset()` — иначе сбросятся `uploadedById` / `failedById`. `publish()` при `status === 'failed'` уже разрешён (guard только на `uploading`). Убедиться, что `inFlightRef` в `finally` сбрасывается и повторный вызов возможен.

- [ ] **Step 5: `publishProgressModalShowRunFooter`**

`publishModal.phase === 'publishRun' && !publishProgressModalPublishRunDismissDisabled` (кнопка «Закрыть» только когда dismiss разрешён; «Повторить» только при `failed` — передавать в модалку `retryDisabled: publishVm.state.status !== 'failed'`).

- [ ] **Step 6: Коммит**

```bash
git add satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts satib/screens/CreateListing/CreateListing.types.ts satib/screens/CreateListing/hooks/useCreateListingCustomText.ts
git commit -m "feat(create-listing): publish modal error summary and retry wiring in VM"
```

---

### Task 6: Модалка — UI сводки и футер

**Files:**

- Modify: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.types.ts`
- Modify: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.screen.tsx`
- Modify: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.styles.ts`
- Modify: `satib/screens/CreateListing/CreateListing.screen.tsx`
- Modify: `satib/screens/CreateListing/flow/CreateListingStepShell.tsx`

- [ ] **Step 1: Расширить пропсы типа**

Дублировать поля из `CreateListingViewProps` для модалки (или импорт `PublishProgressErrorSummaryVm` из types экрана — избегайте циклов: держите тип сводки в `PublishListingProgressModal.types.ts` и реэкспорт в `CreateListing.types` через `import type`).

- [ ] **Step 2: Реализация screen**

В ветке `mode === 'publishRun'`:

1. После `logContainer` — если `errorSummary != null`, блок с `Typography` (стили из `styles.errorSummaryBox`), строки: этап, сообщение, опционально HTTP, intent, источник.
2. Если `showRunFooter` — ряд кнопок как в confirm: «Закрыть» → `onPublishProgressModalClose`, «Повторить» → `onPublishProgressModalRetry`, `disabled` на Повторить когда `!retryEnabled`.

```typescript
const onRequestClose = () => {
  if (mode === 'confirm' || !publishRunDismissDisabled) {
    onPublishProgressModalClose();
  }
};

<ModalWrapper visible={visible} onClose={onRequestClose} ... />
```

Переименуйте проп: старый `onConfirmNo` для confirm остаётся; для run используйте один `onPublishProgressModalClose` из родителя **тот же**, что и `onConfirmNo` в VM (алиас в `CreateListing.screen`: `onConfirmNo={viewProps.onPublishProgressModalClose}` и для confirm тоже).

- [ ] **Step 3: Стили**

```typescript
errorSummaryBox: {
  borderRadius: ms(12),
  padding: s(12),
  backgroundColor: colors.backgroundSurface,
  gap: vs(6),
},
errorSummaryLabel: { color: colors.foregroundSubdued, fontSize: ms(12) },
errorSummaryValue: { color: colors.foregroundRegular, fontSize: ms(13) },
```

- [ ] **Step 4: Коммит**

```bash
git add satib/screens/CreateListing/components/PublishListingProgressModal satib/screens/CreateListing/CreateListing.screen.tsx satib/screens/CreateListing/flow/CreateListingStepShell.tsx
git commit -m "feat(create-listing): publish progress modal error summary and footer"
```

---

### Task 7: Тесты модалки

**Files:**

- Modify: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.test.tsx`

- [ ] **Step 1: Обновить мок ModalWrapper**

```javascript
jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View, Pressable } = require('react-native');
  return {
    ModalWrapper: ({
      visible,
      children,
      onClose,
    }: {
      visible: boolean;
      children: React.ReactNode;
      onClose?: () => void;
    }) =>
      visible
        ? React.createElement(
            View,
            { testID: 'modal-wrapper-mock' },
            React.createElement(
              Pressable,
              { testID: 'modal-backdrop', onPress: onClose, accessibilityRole: 'button' },
              null,
            ),
            children,
          )
        : null,
  };
});
```

- [ ] **Step 2: Тест «failed summary + кнопки»**

Рендер `publishRun` с `errorSummary`, `showRunFooter`, `retryEnabled: true`, нажать `listing-wizard-publish-progress-retry` и `listing-wizard-publish-progress-close` (префикс параметризуйте).

- [ ] **Step 3: Тест «dismiss disabled — backdrop не закрывает»**

`publishRunDismissDisabled: true` — `fireEvent.press(backdrop)` → `onClose` не вызывался (если backdrop есть; иначе пропустите).

- [ ] **Step 4: Запуск**

Run: `pnpm --dir satib test -- screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.test.tsx`

- [ ] **Step 5: Коммит**

```bash
git add satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.test.tsx
git commit -m "test(create-listing): publish progress modal error footer"
```

---

### Task 8: Полный прогон и локализация

- [ ] **Step 1:** `pnpm --dir satib test` — весь пакет зелёный.

- [ ] **Step 2:** `pnpm --dir satib type-check`

- [ ] **Step 3:** Lingui extract/compile по репо-скриптам, закоммитить обновлённые каталоги `locales/`.

- [ ] **Step 4: Коммит**

```bash
git add satib/locales && git commit -m "chore(i18n): extract compile for publish modal strings"
```

---

## Self-review (план vs spec)

| Требование spec | Задача |
|-----------------|--------|
| Кнопки Закрыть / Повторить в `publishRun` | Task 6 |
| Повторить: `retryFailed` при failed медиа + `uploadOne` | Task 3 `canRetryFailedMedia`, Task 5 |
| Повторить: иначе `publish()` + лог | Task 4, Task 5 |
| Закрыть = существующий dismiss + reset при failed | Task 5 (тот же `onDismissPublishModal`), Task 6 |
| Нет прерывания uploading | Task 6 `showRunFooter` завязан на dismiss flag |
| Сводка: этап, текст, HTTP, intent, источник | Task 5, 6 |
| Источник сервер/сеть/проверка | Task 1–3 |
| testID `-close` / `-retry` | Task 6 (префикс + суффикс) |
| Тап фона = Закрыть | Task 6 `onRequestClose` |

**Placeholder scan:** нет TBD в шагах; `onPublishProgressModalRetry` не должен вызывать `reset` перед полным `publish()` — проверить вручную сценарии create / edit / republish.

**Согласованность имён:** `PublishProgressErrorSummaryVm` vs экспорт из модалки — выровнять один источник правды для типа сводки.

---

Plan complete and saved to `docs/superpowers/plans/2026-04-14-create-listing-publish-progress-modal-error-retry.md`.

**Два варианта выполнения:**

1. **Subagent-Driven (рекомендуется)** — отдельный субагент на каждую задачу, ревью между задачами; требуется навык superpowers:subagent-driven-development.

2. **Inline Execution** — выполнять задачи в этой сессии пакетами с чекпоинтами; навык superpowers:executing-plans.

Отдельный git worktree для исполнения плана — по желанию (как в writing-plans / brainstorming), для этой фичи не обязателен.

**Какой вариант выполнения выбираете?**
