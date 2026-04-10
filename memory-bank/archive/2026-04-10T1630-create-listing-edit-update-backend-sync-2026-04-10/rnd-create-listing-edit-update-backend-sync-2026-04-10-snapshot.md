# R&D: CreateListing — редактирование / republish и «PATCH не сохраняется на бэкенде»

**Date:** 2026-04-10  
**Task:** `create-listing-edit-update-backend-sync-2026-04-10`  
**Status:** draft  
**Triggered by:** /rnd (запрос: ошибки обновления объявления, вариации без сохранения на бэкенде)

## Research Question

Почему пользователь и QA могут наблюдать **успех на клиенте при отсутствии изменений на сервере** (или наоборот — «ничего не отправилось») в флоу **CreateListing** в режимах **`edit` / `republish`** с **`PATCH /ads/{id}`**, и какой порядок работ (клиент vs контракт API) минимизирует ложные срабатывания?

## Constraints (non-negotiable)

- **Mobile:** React Native / Expo, TypeScript; навигация только React Navigation; submit-контур уже унифицирован (**`runListingAdPersistPhase`**, **`usePublishListing`**) — см. `rnd-listing-ad-submit-pipeline-unification-2026-04-08.md`.
- **Transport:** `adsApi.updateAd` → **`PATCH`** по `getUpdateAdPath(adId)`; типы **`UpdateAdDto`** из OpenAPI-ориентированного слоя.
- **Источник черновика при republish/edit:** преимущественно **`AdListItemDto`** из **`GET /ads/my`** + гидратация **`hydrateListingWizardDraftFromAdListItem`**.
- **Существующие артефакты:** RFC **`rfc-my-ads-republish-prefill-2026-04-08.md`** (backlog: fallback **`getAdDetails`**, PATCH + новые фото) — не отменяет этот R&D, а дополняет.

## As-is: найденные точки отказа / расхождения (код)

### A. Клиент: `retryFailed` не вызывает persist

В **`usePublishListing.retryFailed`** после успешной дозагрузки медиа выставляется **`PUBLISH_SUCCESS`**, но **`runListingAdPersistPhase`** **не вызывается**. Для сценария «часть фото не залилась → retry» пользователь может увидеть успех **без** повторного **PATCH/POST**.

- **Файл:** `satib/screens/CreateListing/hooks/usePublishListing.ts` (`retryFailed`, ветка `finally` / `PUBLISH_SUCCESS`).

### B. Гидратация: пустой `cityName` → блокировка PATCH до сети

**`buildUpdateAdDtoFromDraft`** требует **`draft.location.cityName`** (иначе **`missing_city_name`**). В **`hydrateListingWizardDraftFromAdListItem`** поле берётся из **`dto.city_name`** / вложенного `location` только после **`normalizeAdListItemDto`**. Если бэкенд в списке «мои» **не отдаёт** город (или отдаёт в нестандартном поле), черновик открывается с координатами и адресом, но **persist для update блокируется** на клиенте (toast «Проверьте адрес…»), что воспринимается как «не сохранилось».

- **Файлы:** `hydrateListingWizardDraftFromAdListItem.ts`, `buildUpdateAdDtoFromDraft.ts`, `normalizeAdListItemDto.ts`.

### C. `resolveLocation` + страна: только `UZ` / `TJ`

Оба билдера (**create** и **update**) принимают **`country_code`** только **`UZ` | `TJ`**. Для **`market: 'kz'`** (и иных) при «легальном» ответе resolve с другим кодом клиент вернёт **`missing_country_code`** и **не вызовет API**.

- **Файл:** `buildUpdateAdDtoFromDraft.ts` (и зеркально `buildCreateAdDtoFromDraft.ts`).

### D. Частичный PATCH и `photoOrder`

В **`UpdateAdDto`** поле **`photoOrder`** добавляется **только если** длина массива **> 0**. Если пользователь удалит все фото (пустой **`draft.photoIds`**), тело PATCH **может не содержать** `photoOrder` — поведение бэкенда (сохранить старые фото vs очистить) **должно быть явно зафиксировано** в контракте; иначе визуально «сохранил», на витрине — старые картинки.

### E. Одинаковый UX успеха для create и update

После **`PERSIST_SUCCESS`** показывается toast **«Объявление отправлено на модерацию»** для обоих intent — при **200** от PATCH без изменения сущности со стороны API пользователь **не отличит** «приняли и пере-модерируют» от «no-op».

### F. Видео и список «мои»

Гидратация из списка выставляет **`videoIds: []`**. В типе **`UpdateAdDto`** в клиенте **нет** полей видео — изменение видео при редактировании **не уедет** текущим контрактом (если продукт ожидает иное — это разрыв продукт/API).

## Options

### Option 1 — Клиент-first: исправить дефекты + ужесточить наблюдаемость

**Идея:** (1) В **`retryFailed`** после успешного media-phase вызывать **`runListingAdPersistPhase`** с актуальным **`mergedUploadedById`** и intent **update**, либо реиспользовать общий хвост **`publish`**. (2) Для **`missing_city_name`**: fallback из **`addressLabel` / `region` / повторный `getAdDetails`** (см. Option 2). (3) Логи: **`listingWizard.publish.update.success`** уже есть — добавить **hash тела** / **ключевые поля** (без PII) и **сравнение** с предыдущим снимком при необходимости. (4) Документировать в handoff семантику **пустого `photoOrder`**.

**Скетч:** правки только в `satib/screens/CreateListing/**` + Jest на `retryFailed` + `runPersistPhase` mock.

### Option 2 — Обогащение черновика: `getAdDetails` перед edit/republish

**Идея:** То, что уже в **backlog RFC MA-RP**: при входе в **`edit`/`republish`** подгружать **детальную карточку** и мержить в draft поля, которых нет в **`GET /ads/my`** (город, уточнённые атрибуты, медиа-метаданные). Снижает **B** и расхождения «список vs витрина».

**Скетч:** thin hook в connected flow + mapper `AdDetailsResponseDto` → patch к `ListingWizardDraft` (отдельный domain-модуль).

### Option 3 — Контракт бэкенда: идемпотентный PATCH с явным ответом

**Идея:** Сервер возвращает **тело** с **версией/etag**, списком **применённых полей** или **флагом** `changed: boolean`; при отклонении поля — **4xx** с кодом. Клиент трактует **200 с `changed: false`** как отдельный UX (toast «Изменений нет»).

**Скетч:** правка OpenAPI + `adsApi.updateAd` парсинг ответа + UI ветка (вне scope только mobile — нужен API).

## Trade-offs

| Criterion | Option 1 — client fixes + logs | Option 2 — getAdDetails hydrate | Option 3 — API response contract |
|-----------|-------------------------------|--------------------------------|----------------------------------|
| Security | Без изменений; логи без сырья | +1 запрос; не тянуть лишнее в лог | Явная модель ошибок на сервере |
| Go/RN compatibility | Только TS/mobile | + слой маппинга details→draft | Требует Go/OpenAPI изменений |
| Performance | Минимум | + latency на вход в flow | Зависит от ответа PATCH |
| Maintainability | Высокая; узкий diff | Средняя; два источника правды | Высокая при стабильном контракте |
| Docker/CI impact | Jest только | + контрактные моки details | CI бэкенда + клиент |
| Time to implement | Низкий–средний | Средний | Высокий (координация команд) |

## Recommendation

**Option 1** — в первую очередь: исправить **`retryFailed` → persist** (это прямой баг «успех без PATCH») и добавить **таргетные тесты**. Параллельно зафиксировать в **backend-handoff** семантику **`photoOrder`** и пустого списка фото.

**Option 2** — следующий шаг, если после (1) остаются кейсы **B** (нет `city_name` в my-ads) или расхождения полей с витриной; совпадает с уже запланированным backlog RFC MA-RP.

**Option 3** — при повторяющихся «тихих» 200 на staging: без серверного **changed/applied** клиент не может надёжно отличить успех от no-op.

**Rationale:** Симптом «не сохранилось» часто смешивает **(а)** отсутствие второго PATCH после retry, **(б)** блокировку на **`buildUpdateAdDtoFromDraft`**, **(в)** семантику частичного PATCH. Сначала устраняем доказуемые дефекты клиента и неполноту DTO из списка; затем усиливаем источник данных и при необходимости контракт ответа PATCH.

## Impact on RFC / ADR

- **RFC:** `memory-bank/rfc/rfc-my-ads-republish-prefill-2026-04-08.md` — § Backlog (**getAdDetails**, PATCH + новые фото): связать с Option 2 и пунктом **B** этого R&D.
- **RFC:** `memory-bank/rfc/rfc-listing-wizard-create-listing-structure-batch-upload-2026-04-06.md` — Phase C / publish: ссылка на обязательный persist после retry (если вводим правило в доке).
- **Creates/updates ADR:** опционально после `/build` — короткий ADR «PATCH photoOrder empty semantics» при подтверждении бэкенда.
- **Contradicts existing ADR:** NO.

## References

- `memory-bank/creative/rnd-listing-ad-submit-pipeline-unification-2026-04-08.md`
- `memory-bank/rfc/rfc-my-ads-republish-prefill-2026-04-08.md`
- `satib/screens/CreateListing/hooks/usePublishListing.ts`
- `satib/screens/CreateListing/domain/listingAdSubmit/runListingAdPersistPhase.ts`
- `satib/screens/CreateListing/domain/build-update-ad-dto/buildUpdateAdDtoFromDraft.ts`
- `satib/screens/CreateListing/domain/hydrate-listing-wizard-draft-from-ad-list-item/hydrateListingWizardDraftFromAdListItem.ts`
