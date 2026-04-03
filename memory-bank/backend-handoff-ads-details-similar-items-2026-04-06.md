# Backend handoff — объявление: похожие (`similarItems`)

**Дата:** 2026-04-06  
**Эпик (mobile):** `details-reviews-product-polish-2026-04-06` — **DR-M10**  
**Статус верификации на стейдже/проде:** не выполнялась из репозитория; ниже — контракт и чеклист для команды.

---

## 1. Контракт API (ожидание клиента)

- **Метод / путь:** `GET /ads/{id}` (в коде: `getAdDetailsPath(adId)` → `` `/ads/${encodeURIComponent(adId)}` ``).
- **Тело ответа (фрагмент):** поле **`similarItems`** — массив объектов, совместимых с **`AdDetailsSimilarItemDto`** (`satib/api/ads/ads.types.ts`):
  - `id: string`
  - `title: string`
  - `priceText: string`
  - `locationText: string`
  - `imageUri: string`
- **Отсутствие поля / пустой массив:** клиент трактует как «нет похожих» и показывает **empty state** в секции (не ошибка, не краш).

---

## 2. Поведение мобильного клиента (as-built)

1. **`adsApi.getAdDetails(id)`** — `GET` деталей, затем **`mergeAdDetailsResponse(resp.data, id)`** (`satib/api/ads/adsApi.ts`).
2. **`mergeAdDetailsResponse`** возвращает `{ ...data, listingMeta, seller, images, quickQuestions, characteristics }` — поле **`similarItems`** приходит из **`...data`** без отдельной нормализации (если бэкенд прислал — оно доходит в DTO).
3. **`toDetailsViewModel(dto)`** (`satib/screens/Details/utils/toDetailsViewModel.ts`) задаёт **`similarItems: dto.similarItems ?? []`**.
4. **UI:** `Details.screen` → `ListingDetailsContent` → **`ListingDetailsSimilarSection`**: сетка карточек или **`emptyMessage`** при пустом списке.

**Ограничение (RFC):** в типе деталей **нет `categoryId`** для объявления — клиентский fallback вида «подтянуть ленту по категории» без расширения OpenAPI **не реализован** (**DR-M11** остаётся опциональным до решения продукт/бэкенд).

---

## 3. Чеклист верификации (staging / prod, вручную)

1. Вызвать **`GET /ads/{реальный_id}`** для объявления с известной категорией/регионом.
2. Убедиться, что в JSON есть **`similarItems`** (массив).
3. Если массив **всегда пустой** для типичных объявлений — зафиксировать: это **ожидаемо** или **пробел бэкенда**?
4. Если нужны похожие при пустом `similarItems` — выбрать стратегию из RFC:
   - **(a)** наполнять `similarItems` на бэкенде в том же ответе;
   - **(b)** расширить DTO (например, `categoryId`) + отдельный запрос ленты на клиенте (**DR-M11**);
   - **(c)** отдельный endpoint вида **`GET /ads/:id/similar`** + контракт в OpenAPI.

---

## 4. Резолюция Open Q1 (RFC)

**Вопрос:** бэкенд гарантирует непустой `similarItems` или нужен второй endpoint / fallback?

**Ответ на стороне mobile (2026-04-06):** клиент **не предполагает** непустой список; пустой массив — штатный UX. **Гарантия наполнения** и выбор **(a)/(b)/(c)** — зона **бэкенда и продукта** после проверки по §3. До этого **DR-M11 (клиентский fallback)** **не делаем**.

---

## 5. Ссылки на код

- DTO: `satib/api/ads/ads.types.ts` — `AdDetailsResponseDto`, `AdDetailsSimilarItemDto`
- API: `satib/api/ads/adsApi.ts` — `getAdDetails`, `mergeAdDetailsResponse`
- VM: `satib/screens/Details/utils/toDetailsViewModel.ts`
- UI: `satib/components/Organisms/ListingDetailsContent/components/ListingDetailsSimilarSection.tsx`
