# R&D: единый не-UI контур submit объявления (create / edit / republish)

**Date:** 2026-04-08  
**Task:** `listing-ad-submit-unification` (кросс-эпик: `listing-wizard-create-listing-structure-batch-upload-2026-04-06`, `my-ads-republish-prefill-2026-04-08`, правки «Редактировать»)  
**Status:** final  
**Triggered by:** /rnd (вопрос пользователя: централизовать логику, не экраны)

## Research Question

Как **свести в одну понятную историю** (без «бога-хука» и без смешения UI) подготовку данных, upload медиа, resolve гео, сборку DTO и вызов API для **создания**, **редактирования** и **повторной публикации** объявления, чтобы режимы отличались **минимальным** набором правил, а не копипастой веток?

## Constraints (non-negotiable)

- **Stack:** React Native / Expo, TypeScript; навигация только React Navigation; чувствительные данные — по правилам проекта (SecureStore / redacted logs).
- **Слои:** UI «тупой»; flow — хуки/connected; **чистая domain-логика** — без React (`buildCreateAdDtoFromDraft`, `buildUpdateAdDtoFromDraft`, `hydrateListingWizardDraftFromAdListItem`, `uploadMediaBatch`, `ensureUploadableFileUriWithMeta` уже в этом духе).
- **Транспорт:** централизованный `adsApi` + единые типы OpenAPI/Swagger; **POST create** vs **PATCH update** — разные контракты, но **общий источник правды** — `ListingWizardDraft` + `resolvedLocation` + `uploadedById`.
- **Существующие ADR/R&D:** не отменяют unification; см. `rnd-create-listing-wizard-structure-review-2026-04-06.md` (god-hook коннектора — отдельная ось от submit-pipeline). ADR по семишаговому визарду — про UX/навигацию, не про API-ветвление.

## As-is (фрагментация, которую чувствует команда)

| Зона | Где живёт | Риск |
|------|-----------|------|
| Режим flow | `CreateListingFlowProvider` (`flowMode`, `sourceAdId`) | Ок как **контекст входа**, но submit «знает» режим через флаги |
| Публикация | `usePublishListing.ts` | Длинный `publish()` с веткой `isPatchExistingAd` vs `createAd` |
| DTO | `buildCreateAdDtoFromDraft` / `buildUpdateAdDtoFromDraft` | Дублирование полей/правил, расходятся при изменении swagger |
| Вход с «Мои объявления» | hydrate из `AdListItemDto` + кэш `loadedDtoById` | Отдельный путь от «чистого» create |
| Наблюдаемость | `uiLog*` внутри `usePublishListing` | При переносе в domain — нужен адаптер логгера |

Итог: **один пользовательский сценарий «отправить объявление на сервер»** размазан по **контексту + хуку + двум билдерам + навигации из My Ads**.

## Options

### Option 1 — «Стратегия» в domain: один use-case `runListingAdSubmit`

**Идея:** Чистая функция (или класс без UI) вида:

```text
runListingAdSubmit(input): Promise<SubmitResult>
```

где `input` включает `draft`, `settings`, `uploadedById` (после batch), опционально `remotePhotoRefs`, **`intent`**: `{ kind: 'create' } | { kind: 'update'; adId: string }`.

Внутри: обязательные шаги **детерминированы**: валидация локации → `resolveLocation` → **один** маппинг в «универсальный внутренний снимок» (опционально) → выбор **terminal**: `createAd` / `updateAd` + единая обработка ошибок/кодов.

**Скетч:** `satib/screens/CreateListing/domain/listingAdSubmit/` — `runListingAdSubmit.ts`, тесты с моками `adsApi` и без RN.

**Плюс:** Один файл «истины» для порядка операций и сообщений об ошибках.  
**Минус:** Upload и `publish` state (lock, retry, `mergedUploadedById`) всё равно остаются в React-слое или требуют явного **порта** `uploadBatchPort`.

### Option 2 — Фазовый pipeline + «терминал» (рекомендуемый каркас)

**Идея:** Явно зафиксировать **фазы** (как таблицу или конвейер), общие для всех режимов:

1. **MEDIA_PREP** — `ensureUploadableFileUriWithMeta` / фильтр unsupported (уже есть).  
2. **MEDIA_UPLOAD** — `uploadMediaBatch` + merge в `uploadedById` / `failedById`.  
3. **LOCATION_RESOLVE** — `adsApi.resolveLocation` при валидных координатах.  
4. **DTO_BUILD** — полиморфно: `buildCreatePayload` | `buildUpdatePayload` (тонкие обёртки над существующими builders).  
5. **API_TERMINAL** — `createAd` | `updateAd(adId, ...)`.

**Режим** (`create` | `edit` | `republish`) влияет только на:

- наличие `adId` для терминала;
- какой builder вызывать на фазе 4 (или один builder с параметром `mode` внутри domain, если контракты схлопнуть).

**Хук `usePublishListing`** превращается в **оркестратор фаз**: держит lock, dispatch в publish-context, вызывает **одну** domain-функцию `executeListingSubmitPhases(deps)` или пошагово с `onPhaseComplete` для тестов.

**Плюс:** Видно «где мы» при дебаге; проще добавить **retry только фазы 2** без дублирования resolve/create.  
**Минус:** Нужна дисциплина не раздувать `execute*` второй god-функцией — фазы лучше **отдельными маленькими модулями** + тонкий runner.

### Option 3 — Три узких хука + композиция

**Идея:** Разделить на:

- `useListingMediaUploadPhase` — только batch + merge state;
- `useListingResolveAndBuildDto` — location + builders (принимает `SubmitIntent`);
- `useListingAdApiCall` — только `createAd` / `updateAd` + маппинг ошибок в `errorKey`.

Четвёртый **`useListingSubmitComposer`** склеивает их в одном месте для CTA.

**Плюс:** Хорошо для RNTL/моков по частям.  
**Минус:** Публичная поверхность шире; риск **циклических зависимостей** и неочевидного порядка без явного pipeline-документа.

## Trade-offs

| Criterion | Option 1 — monolithic use-case | Option 2 — phased pipeline + terminal | Option 3 — three hooks + composer |
|-----------|-------------------------------|--------------------------------------|-----------------------------------|
| Понятность потока | Высокая в одном месте | Очень высокая (фазы именованы) | Средняя (нужна диаграмма) |
| Тестируемость domain | Отлично (один вход) | Отлично (фазы по файлам) | Хорошо (юниты по хукам — тяжелее) |
| Интеграция с React state | Через порты/инъекцию | Runner в хуке, фазы pure | Хуки уже «в React» |
| Дублирование create/update | Можно снизить одним внутренним DTO | То же, на фазе DTO_BUILD | Зависит от composer |
| Время внедрения | Среднее | Среднее (рефактор `usePublishListing`) | Дольше (API поверхности) |
| Риск god-object | Есть, если не дробить | Низкий при маленьких модулях | Низкий при узких хуках |

## Recommendation

**Option 2 (фазовый pipeline + терминал)** — основной каркас; внутри фазы **4–5** допустимо приблизиться к **Option 1** (одна domain-функция `buildAndSendListingAd`, если билдеры остаются раздельными файлами).

**Rationale:**

1. **Create / edit / republish** уже делят **один и тот же дорогой путь** (медиа → координаты → resolve → API). Различие — **ID объявления** и **форма DTO**; это естественно выражается как **терминал** после общих фаз.
2. Команда просит не «один хук на всё», а **понятную историю** — именованные фазы + один runner в `domain/` дают **читаемый журнал** и точки для логов (`phase`, `result`) без смешения с Lingui.
3. Текущий `usePublishListing` — логичный **адаптер**: оставить в нём только React-специфику (lock, context dispatch, toast/i18n), а тело веток **вынести** в `listingAdSubmit/*` с Jest без RN.

**Не рекомендую** на старте **Option 3** как целевую архитектуру: без явной диаграммы фаз снова получится «разрозненность», только на трёх файлах.

**Spike (опционально, 0.5–1 д):** вынести из `usePublishListing` только фазы **LOCATION_RESOLVE → DTO_BUILD → API_TERMINAL** в `runListingAdPersistPhase.ts` с тестом таблицей (create vs update, missing location). Если зелёно — переносить MEDIA в тот же runner.

## Impact on RFC / ADR

- **RFC:** дополнить `rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md` § Phase C / publish — ссылка на pipeline; `rfc-my-ads-republish-prefill-2026-04-08.md` — режимы `edit`/`republish` как **один submit-контур** с разным terminal.
- **ADR:** при закреплении контракта «единый internal snapshot → create/update DTO» — отдельный короткий ADR (`/adr`), если решите схлопывать поля билдеров.
- **Contradicts existing ADR:** NO.

## References

- `memory-bank/creative/rnd-create-listing-wizard-structure-review-2026-04-06.md` — структура экрана/коннектора (ортогонально submit).
- `satib/screens/CreateListing/hooks/usePublishListing.ts` — текущий orchestrator.
- `satib/screens/CreateListing/domain/build-create-ad-dto/`, `build-update-ad-dto/` — билдеры.
- `satib/screens/CreateListing/flow/CreateListingFlowProvider.tsx` — контекст режима (`flowMode`, `sourceAdId`).
