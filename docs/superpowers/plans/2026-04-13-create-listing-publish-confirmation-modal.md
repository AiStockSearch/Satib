# Create Listing publish confirmation + progress modal — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Перед вызовом `publish()` показать модалку подтверждения (Да/Нет); по «Да» — та же модалка в режиме журнала шагов публикации; по успеху закрыть журнал и сохранить текущий UX «модерация → домой» через существующий `StatusModal`.

**Architecture:** Локальный UI-state модалки (`idle` | `confirm` | `publishRun`) и массив строк журнала в `useCreateListingStepPropsVm` (или выделенный хук `usePublishConfirmModalState` в том же каталоге). `usePublishListing` получает опциональный `onPublishEvent`; доменные функции `uploadMediaBatch` / оркестратор по желанию прокидывают колбэк **после каждого файла** для строк «Фото N». Существующий `PUBLISH_*` reducer и `navigateToHomeFeed` через `onCloseModerationModal` не ломаем: после `PUBLISH_SUCCESS` сначала закрываем модалку прогресса, затем срабатывает уже существующий `useEffect` на `moderationModalVisible`.

**Tech stack:** React Native, Lingui (`useCreateListingCustomText` / макросы в connected), `ModalWrapper` из `@/wrapper/Modal/wrapper.modal`, существующие `usePublishListing`, `useCreateListingCtaHandlers`, `CreateListingStepShell`, Jest + RNTL.

**Spec:** `docs/superpowers/specs/2026-04-13-create-listing-publish-confirmation-modal-design.md`

---

## File map (создать / изменить)

| Путь | Назначение |
|------|----------------|
| `satib/screens/CreateListing/domain/publishEvents/types.ts` | Дискриминированный union событий для журнала (`media_item_ok`, `media_item_fail`, `persist_start`, `persist_ok`, `persist_fail`, `skipped_no_uploader`, …). |
| `satib/screens/CreateListing/domain/publishEvents/appendPublishLogEntry.ts` | Чистая функция: предыдущий лог + событие → новый лог (лимит, например 200 строк). |
| `satib/screens/CreateListing/components/PublishListingProgressModal/` | `PublishListingProgressModal.screen.tsx` (View), `PublishListingProgressModal.styles.ts`, `index.ts`, опционально `.types.ts`. |
| `satib/screens/CreateListing/hooks/usePublishListing.ts` | Параметр `onPublishEvent?`; вызовы на ключевых точках + прокидка в `uploadMediaBatch` при наличии колбэка. |
| `satib/screens/CreateListing/data/upload-media-batch/uploadMediaBatch.ts` | Опциональный `onItemSettled?: (item, outcome) => void` после каждого `uploadOne`. |
| `satib/screens/CreateListing/domain/listingAdSubmit/mediaPorts.ts` (или где объявлен `uploadMediaBatch` в ports) | Прокинуть `onItemSettled` в вызов батча, если тип портов расширяется. |
| `satib/screens/CreateListing/domain/listingAdSubmit/runListingAdMediaPhases.ts` | Принять опциональный колбэк и передать в `ports.uploadMediaBatch`. |
| `satib/screens/CreateListing/hooks/useCreateListingCtaHandlers.ts` | Вместо прямого `void publish()` на последнем шаге — `onRequestPublish()` (открыть `confirm`). |
| `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts` | Состояние модалки, связка `onPublishEvent` → лог, `onRequestPublish` / `onConfirmPublish` / `onDismissPublishModal`, блокировка дубля старта. |
| `satib/screens/CreateListing/hooks/useCreateListingCustomText.ts` | Строки для confirm + строки для типов событий журнала (или шаблоны с параметрами `n`, `kind`). |
| `satib/screens/CreateListing/flow/CreateListingStepShell.tsx` | Рендер `PublishListingProgressModal`, `primaryDisabled` учитывает `publishModalBlocking` из `viewProps`. |
| `satib/screens/CreateListing/CreateListing.types.ts` | Новые поля `viewProps` для модалки и флага блокировки CTA. |
| `satib/screens/CreateListing/__tests__/appendPublishLogEntry.test.ts` | Юнит лимита лога. |
| `satib/screens/CreateListing/__tests__/PublishListingProgressModal.test.tsx` или RNTL на shell | Режимы confirm / publishRun. |
| `satib/screens/CreateListing/__tests__/usePublishListing.test.tsx` | Проверить, что `onPublishEvent` вызывается (мок) без регрессий существующих сценариев. |
| `satib/locales/*.json` | После `pnpm --dir satib lingui:extract` (или эквивалент в package.json) — новые id. |

---

### Task 1: Типы событий и чистый reducer лога

**Files:**
- Create: `satib/screens/CreateListing/domain/publishEvents/types.ts`
- Create: `satib/screens/CreateListing/domain/publishEvents/appendPublishLogEntry.ts`
- Create: `satib/screens/CreateListing/domain/publishEvents/index.ts` (re-export)
- Create: `satib/screens/CreateListing/__tests__/appendPublishLogEntry.test.ts`

- [ ] **Step 1:** Определить `PublishLogEntry = { id: string; ts: number; kind: 'info' | 'error' | 'success'; messageKey: string; messageParams?: Record<string, string | number> }` (сообщение не хранить как произвольный пользовательский текст API — хранить `messageKey` + params для i18n в connected).

- [ ] **Step 2:** Реализовать `appendPublishLogEntry(log, entry, { maxEntries: 200 })`.

- [ ] **Step 3:** Написать тест: при превышении лимита самые старые записи отбрасываются.

**Команда проверки:** `pnpm --dir satib test -- appendPublishLogEntry`

---

### Task 2: `uploadMediaBatch` — колбэк по завершении каждого элемента

**Files:**
- Modify: `satib/screens/CreateListing/data/upload-media-batch/uploadMediaBatch.ts`
- Modify: `satib/screens/CreateListing/data/upload-media-batch/types.ts` (если нужен тип параметров)
- Modify: `satib/screens/CreateListing/__tests__/data.uploadMediaBatch.test.ts` (создать или дополнить)

- [ ] **Step 1:** Добавить в параметры опционально `onItemSettled?: (item: UploadMediaBatchItem, result: { ok: true; uploaded: TUploaded } | { ok: false; error: string }) => void`, вызывать сразу после успешного `uploadOne` или в `catch`.

- [ ] **Step 2:** Тест: три элемента, `uploadOne` резолвится по очереди — счётчик вызовов `onItemSettled` равен 3; при ошибке на втором — второй вызов с `ok: false`.

**Команда:** `pnpm --dir satib test -- uploadMediaBatch`

---

### Task 3: Прокинуть колбэк через `runListingAdMediaPhases` и ports

**Files:**
- Modify: `satib/screens/CreateListing/domain/listingAdSubmit/runListingAdMediaPhases.ts`
- Modify: `satib/screens/CreateListing/domain/listingAdSubmit/mediaPorts.ts` (или файл, где `uploadMediaBatch` вызывается из `defaultListingAdMediaPorts`)
- Modify существующие тесты домена, если ломается сигнатура.

- [ ] **Step 1:** Расширить `RunListingAdMediaPhasesInput` опциональным `onMediaItemSettled?` и передать в `ports.uploadMediaBatch`.

- [ ] **Step 2:** В default ports передать в `uploadMediaBatch` соответствующий колбэк.

**Команда:** `pnpm --dir satib test -- runListingAdMediaPhases` (или шире `domain.runListingAd`)

---

### Task 4: `usePublishListing` — `onPublishEvent` и эмиссия

**Files:**
- Modify: `satib/screens/CreateListing/hooks/usePublishListing.ts`
- Modify: `satib/screens/CreateListing/__tests__/usePublishListing.test.tsx`

- [ ] **Step 1:** Добавить в аргументы хука `onPublishEvent?: (e: import('../domain/publishEvents/types').PublishPipelineEvent) => void` (тип `PublishPipelineEvent` — узкий union: `publish_started`, `media_prepare`, `media_item_done`, `media_batch_summary`, `persist_started`, `persist_success`, `persist_failed`, `retry_started`, …).

- [ ] **Step 2:** В начале `publish` и `retryFailed` — emit `publish_started` / `retry_started`.

- [ ] **Step 3:** Перед `runMediaPhases` — emit `media_prepare` с `total` из `items.length`.

- [ ] **Step 4:** Передать в `runMediaPhases` колбэк, мапящий `onMediaItemSettled` в события `media_item_done` (с индексом фото/видео по порядку в `items`).

- [ ] **Step 5:** После `runMediaPhases` — `media_batch_summary` из `uploadBatchLog`, если есть.

- [ ] **Step 6:** В `runPersistTail` — события вокруг `runPersistPhase` (старт / успех / fail с `reason` или `parsed.status` без сырого тела).

- [ ] **Step 7:** В тестах передать мок `onPublishEvent` в `renderHook` и `await publish()` — ожидать минимум порядок: `publish_started` → … → при успехе `persist_success`.

**Команда:** `pnpm --dir satib test -- usePublishListing`

---

### Task 5: Презентационная модалка

**Files:**
- Create: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.types.ts`
- Create: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.styles.ts`
- Create: `satib/screens/CreateListing/components/PublishListingProgressModal/PublishListingProgressModal.screen.tsx`
- Create: `satib/screens/CreateListing/components/PublishListingProgressModal/index.ts`

- [ ] **Step 1:** Props: `visible`, `mode: 'confirm' | 'publishRun'`, `confirmTitle`, `confirmDescription`, `yesLabel`, `noLabel`, `runTitle`, `entries: Array<{ id: string; line: string; kind: 'info' | 'error' | 'success' }>` (строки уже переведённые из connected), `publishRunDismissDisabled`, `onConfirmYes`, `onConfirmNo`, `testIDPrefix`.

- [ ] **Step 2:** Прочитать `satib/wrapper/Modal/wrapper.modal.tsx` и выбрать режим (центр vs bottom sheet): для `publishRun` отключить закрытие по backdrop так, как это уже делается в других «блокирующих» модалках проекта; при отсутствии флага — `onClose` no-op пока идёт загрузка.

- [ ] **Step 3:** В `publishRun` — `ScrollView` со списком строк; `testIDPrefix + '-log-line-' + index`.

**Команда:** при наличии fixture — Cosmos; иначе RNTL в Task 7.

---

### Task 6: Состояние в VM + CTA + закрытие перед модерацией

**Files:**
- Modify: `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts`
- Modify: `satib/screens/CreateListing/hooks/useCreateListingCtaHandlers.ts`
- Modify: `satib/screens/CreateListing/CreateListing.types.ts`
- Modify: `satib/screens/CreateListing/hooks/useListingWizardStepCtaVm.ts` **или** только в месте сборки `ctaVm` в step props — добавить `primaryDisabled: ctaVm.primaryDisabled || publishFlowUi.blocking` (предпочтительно в `useCreateListingStepPropsVm` при передаче в `viewProps`, не ломая `useListingWizardStepCtaVm`).

- [ ] **Step 1:** Локальный state: `publishModal: { phase: 'closed' | 'confirm' | 'publishRun'; log: PublishLogEntry[] }`.

- [ ] **Step 2:** Проброс в `useCreateListingCtaHandlers` функции `requestPublish` вместо прямого `publish`: при `stepIndex >= 6` и валидном превью первичный CTA вызывает `requestPublish` → `setPhase('confirm')`, лог очистить.

- [ ] **Step 3:** `onConfirmYes`: `setPhase('publishRun')`, вызвать `publishVm.publish()`. Колбэк событий передавать либо вторым аргументом `publish({ onPublishEvent })`, либо через `usePublishListing({ onPublishEvent })` со стабильной ссылкой (`useRef` + присвоение в эффекте), чтобы не раздувать зависимости `useCallback` внутри хука.

- [ ] **Step 4:** Маппинг `PublishPipelineEvent` → человекочитаемые строки через `i18n._(t\`…\`)` в `useCreateListingStepPropsVm` и `appendPublishLogEntry`.

- [ ] **Step 5:** Синхронизация с модерацией: в `useEffect` где `prev !== 'success' && next === 'success'`, если `publishModal.phase === 'publishRun'`, сначала `setPublishModal({ phase: 'closed', log: [] })` (или `closed` с задержкой через `requestAnimationFrame`/таймаут 0–300 мс), **затем** `setModerationModalVisible(true)` в том же тике или следующем, чтобы не перекрывались два `ModalWrapper`.

- [ ] **Step 6:** `publishVm.isLocked` или `publishState.status === 'uploading'` — держать `publishRun` и блокировать CTA.

- [ ] **Step 7:** При `failed` — оставить модалку открытой, последняя строка `error`, кнопка «Закрыть» сбрасывает фазу и при необходимости `publishVm.reset()`.

**Команда:** `pnpm --dir satib test -- useCreateListingCtaHandlers` и `CreateListing.integration` при наличии.

---

### Task 7: Встраивание в `CreateListingStepShell` + строки Lingui

**Files:**
- Modify: `satib/screens/CreateListing/flow/CreateListingStepShell.tsx`
- Modify: `satib/screens/CreateListing/hooks/useCreateListingCustomText.ts`
- Run: `pnpm --dir satib lingui:extract && pnpm --dir satib lingui:compile` (проверить скрипты в `satib/package.json`)

- [ ] **Step 1:** Прокинуть новые props из `viewProps` в модалку рядом с `StatusModal`.

- [ ] **Step 2:** Добавить `primaryDisabled` в `ListingWizardCtaDock` как `viewProps.ctaPrimaryDisabled` (новое поле), вычисляемое в VM.

- [ ] **Step 3:** RNTL: открытие confirm по мок-нажатию primary на шаге 7 (при необходимости обернуть провайдеры как в `CreateListing.integration.test.tsx`).

**Команда:** `pnpm --dir satib test`

---

### Task 8: Логи приложения (без PII)

**Files:**
- Modify: `satib/screens/CreateListing/hooks/useCreateListingStepPropsVm.ts` (или модалка connected)

- [ ] **Step 1:** На `onConfirmYes` — `uiLogInfo('listingWizard.publish.modal.confirmed', { flowMode: flowOpts.flowMode })`.

- [ ] **Step 2:** На открытие confirm — `listingWizard.publish.modal.open`.

**Без** логирования URI файлов и телефонов.

---

## Spec coverage checklist (self-review)

| Требование спека | Задача |
|------------------|--------|
| Модалка confirm Да/Нет | Task 5–6 |
| Режим publishRun + журнал | Task 5–6 |
| Блокировка CTA при прогоне | Task 6–7 |
| События из домена без дублирования логики | Task 2–4 |
| Тесты | Task 1, 2, 4, 7 |
| Навигация после успеха | Task 6 (модерация → `navigateToHomeFeed` без изменений handler) |
| Lingui | Task 7 |

**Placeholder scan:** нет TBD.

---

## Execution handoff

План сохранён в `docs/superpowers/plans/2026-04-13-create-listing-publish-confirmation-modal.md`.

**Варианты выполнения:**

1. **Subagent-Driven (рекомендуется)** — отдельный субагент на каждую задачу, ревью между задачами.  
2. **Inline Execution** — задачи подряд в этой сессии с чекпоинтами.

Какой вариант предпочитаете?

После завершения имплементации: закоммитить план при необходимости обновления чекбоксов и один коммит на фичу + зелёные тесты.
