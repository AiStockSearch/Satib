# R&D: `POST /files/upload` — ответ только `{ url }` vs требование `id` для `ad-image`

**Date:** 2026-04-10  
**Task:** `files-upload-ad-image-response-shape-2026-04-10` (связь: `files-upload-images-2026-04-08`, CreateListing publish)  
**Status:** draft  
**Triggered by:** /rnd + runtime logs (`dev.satib.uz`): **201** на upload, затем **`Upload response missing id (target=ad-image; keys=url)`**, batch **failedCount: 4**, **uploadedCount: 0**

## Research Question

Как согласовать **фактический ответ** staging/production API (**`201` + тело с ключом `url` без `id`**) с **мобильным контрактом**, где для **`ad-image`** нужен стабильный **`id`** для **`UpdateAdDto.photoOrder`** / **`buildUpdateAdDtoFromDraft`**, не ломая безопасность и не подменяя семантику PATCH?

## Constraints (non-negotiable)

- **Mobile (Satib):** `filesApi.uploadFile` → `normalizeUploadResponse` в `satib/api/files/filesApi.ts`; для **`avatar`** уже разрешён surrogate **`id := url`** (комментарий в коде); для **`ad-image`** и **`review-image`** при отсутствии **`id`** — **throw** (см. тест **`filesApi.test.ts`**: *«rejects url-only response (server must return id for photoOrder)»*).
- **Ads:** `photoOrder: string[]` — **server id** фото, не обязательно публичный URL (см. типы `UpdateAdDto`, RFC MA-RP / listing submit).
- **RFC:** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` — канон **`UploadFileResponseDto.id`** как **«canonical server id»**; ответ бэка должен быть подтверждён.
- **Existing ADRs:** нет зафиксированного ADR, запрещающего расширение нормализатора; противоречий нет.

## As-is (симптом из логов)

1. **`listingWizard.publish.start`**, **`files.upload.request`** с **`type: ad-image`**, **`hasAdId: true`**.
2. **`request.success`** **`status: 201`** для **`POST .../serverApi/files/upload`**.
3. Сразу **`files.upload.error`**: **`Upload response missing id (target=ad-image; keys=url)`**.
4. Итог: **`upload_batch.done`** с **`uploadedCount: 0`**, **`failedCount: 4`** — публикация с новыми фото в режиме **edit/republish** **блокируется на клиенте**, хотя HTTP «успешен».

Вывод: разрыв **контракта тела ответа**, а не сетевой сбой.

## Options

### Option 1 — Backend: всегда возвращать `id` (и опционально `url`)

**Идея:** Привести **`POST /files/upload`** к OpenAPI/RFC: JSON включает **`id`** (или **`file_id`**, **`fileId`** — уже учтены в `pickId`). Клиент остаётся строгим для **`ad-image`**.

**Скетч:** правка Go handler + swagger; мобильный клиент без изменений (или только расширение логов).

**Плюс:** Один источник правды; **`photoOrder`** однозначен.  
**Минус:** Требует релиза API; до него мобильное приложение не сможет завершить upload по текущим правилам.

### Option 2 — Client: извлекать `id` из `url` по согласованному правилу

**Идея:** Если **`id`** отсутствует, но есть **`url`**, извлекать идентификатор (например, последний сегмент пути **`…/uuid.jpg`**, или query **`?id=`**) — только если бэкенд **документирует** стабильный формат URL.

**Скетч:** расширить `normalizeUploadResponse` для `ad-image` (и при необходимости `review-image`) после `pickId` попробовать `extractIdFromUrl(url)`; покрыть Jest кейсами реальных URL с dev/staging.

**Плюс:** Работает без немедленного деплоя бэка, если URL действительно кодирует тот же id, что ждёт PATCH.  
**Минус:** Хрупко при смене CDN/роутинга; риск отправить в **`photoOrder`** не тот токен → **422/500** на PATCH.

### Option 3 — Client: разрешить `url` как `id` surrogate для `ad-image` (как для `avatar`)

**Идея:** Убрать throw при `!id && url` и для **`ad-image`** подставлять **`id = url`**, чтобы **`photoOrder`** содержал полные URL.

**Скетч:** ослабить ветку в `normalizeUploadResponse`; обновить тесты `filesApi`.

**Плюс:** Минимальный diff на клиенте.  
**Минус:** **Высокий риск**, если бэкенд **`photoOrder`** ожидает **внутренний uuid**, а не публичный URL — PATCH не сохранит или сломает витрину; длина/символы URL могут нарушать валидацию.

## Trade-offs

| Criterion | Option 1 — backend `id` | Option 2 — parse id from url | Option 3 — url as surrogate id |
|-----------|-------------------------|------------------------------|--------------------------------|
| Correctness / PATCH safety | Высокая | Средняя (если формат зафиксирован) | Низкая до подтверждения API |
| Time to fix (mobile-only path) | Зависит от бэка | Средний | Низкий |
| Maintainability | Высокая | Средняя | Низкая |
| Alignment with RFC | Полное | Частичное (нужен annex к RFC) | Расходится с каноном `id` |

## Recommendation

**Option 1** — целевое состояние: бэкенд возвращает **`id`** в ответе upload для **`ad-image`** (и **`review-image`**), в swagger явно описаны поля ответа.

Пока API на dev отдаёт только **`url`**: **короткий spike Option 2** — снять **1 реальный JSON/URL** с `dev.satib.uz`, согласовать с бэкендом, является ли последний сегмент пути / вложенный uuid **тем же** идентификатором, что в **`AdPhotoDto.id`**. Если **да** — точечный **`extractIdFromUrl`** + тесты + строка в handoff; если **нет** — не внедрять Option 2/3 и не маскировать проблему.

**Option 3 не рекомендовать** без письменного подтверждения, что **`photoOrder`** принимает полный URL как элемент массива.

## Impact on RFC / ADR

- **RFC:** `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` — § *Backend contract assumptions* / *Response*: зафиксировать фактическое тело **201** (поля `id`, `url`) и поведение при их отсутствии; связь с **`photoOrder`**.
- **Handoff:** новый или дополнение к `memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md` — блок «upload ответ».
- **ADR:** опционально после фиксации контракта на обеих сторонах (`/adr`).
- **Contradicts existing ADR:** NO.

## References

- `satib/api/files/filesApi.ts` — `normalizeUploadResponse`, ветка `avatar` vs throw для `!id`
- `satib/api/files/filesApi.test.ts` — `ad-image: rejects url-only response`
- `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md`
- `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md` (симптом «не сохраняется» может совпадать с непройденным upload → нет валидных ref для PATCH)
