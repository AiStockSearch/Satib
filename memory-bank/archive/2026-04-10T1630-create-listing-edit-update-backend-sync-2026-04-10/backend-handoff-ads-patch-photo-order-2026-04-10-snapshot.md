# Backend handoff: PATCH `/ads/{id}` — `photoOrder` и пустой набор фото

**Date:** 2026-04-10  
**Task:** `create-listing-edit-update-backend-sync-2026-04-10` (CL-US-D1)  
**Client:** Satib mobile — `buildUpdateAdDtoFromDraft` / `UpdateAdDto`

## Контекст

При обновлении объявления клиент шлёт **`PATCH`** с телом **`UpdateAdDto`**. Поле **`photoOrder`** (массив server id фото) добавляется в JSON **только если** в черновике есть хотя бы одно фото (`photoOrder.length > 0`). Если пользователь удалил все фото из мастера, **`photoOrder`** в теле **отсутствует** (не отправляется как `[]`).

**Продукт (mobile target):** сохранение **текста/цены/локации** объявления **не должно** зависеть от успешной загрузки **новых** фото в той же сессии. Если upload фото упал, клиент может прислать PATCH **без** `photoOrder`, чтобы **не трогать** существующую галерею — при условии, что сервер трактует **omit** как «медиа не менять» (вопрос 1 ниже).

## OpenAPI (ads) — подтверждение частичного PATCH

**Источник:** https://dev.satib.uz/serverApi/ads/docs/swagger.json (сверка **2026-04-10**).

- **`PATCH /serverApi/ads/{id}`**, схема **`UpdateAdDto`**: все поля в теле **опциональны** для частичного обновления; в **examples** операции есть сценарии **без** `photoOrder` (только заголовок, только цена, категория, локация).
- **`photoOrder`**: опциональный массив строк — не required для успешного PATCH.
- **`POST /serverApi/ads`** (`createAdDto`): **`required`** = `categoryId`, `location`, `title`, `description` — **без** обязательных полей для фото в схеме; пример создания без медиа в JSON.

Детали и следствия для оркестратора publish: RFC `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` § **OpenAPI ads service**, § **Product priority**.

## Вопрос к API (нужен явный контракт)

1. Если **`photoOrder` отсутствует** в PATCH, сервер **сохраняет** прежний порядок/набор фото или **не меняет** медиа?
2. Как сервер должен интерпретировать **`photoOrder: []`** (пустой массив), если клиент начнёт его отправлять — **удалить все фото** объявления?
3. Есть ли отдельный endpoint или флаг для «снять все изображения» без двусмысленности?

## Рекомендация для согласования

- Зафиксировать в OpenAPI: семантика **omit** vs **`[]`** для `photoOrder`.
- При необходимости «очистить галерею» — либо явное **`photoOrder: []`**, либо **`removeAllPhotos: true`**, чтобы не полагаться на partial PATCH по умолчанию.

## Ссылки

- R&D: `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md` (§ D)
- Upload → **`photoOrder`:** RFC `memory-bank/rfc/rfc-files-upload-images-2026-04-08.md` (§ **Response shape**); R&D `memory-bank/creative/rnd-files-upload-ad-image-response-id-vs-url-2026-04-10.md` — ответ **`POST /files/upload`** должен содержать **`id`**, совместимый с элементами **`photoOrder`**.
