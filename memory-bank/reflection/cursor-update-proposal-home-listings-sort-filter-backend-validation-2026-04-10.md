# Cursor Update Proposal — `home-listings-sort-filter-backend-validation-2026-04-10`

## New rules recommended

- Для **курсорных** списков объявлений: любые параметры, влияющие на порядок/фильтрацию выдачи, должны входить в **React Query `queryKey`** (паттерн `stable*Key` + pure mapper из нормализованного UI-state). Короткая отсылка в `systemPatterns.md` или carelink-playbook § lists.
- При добавлении **нового** query-параметра к `searchAds`/`getAds` — чеклист: OpenAPI/handoff → типы `GetAdsParams` → mapper → `queryKey` → парсер 400 (если сервер валидирует).

## Template improvements

- Шаблон «экран ленты + фильтры из SearchContext»: заготовка для `pickNormalizedSearchQueryFor*` (parent id + сигнатура категории) с комментарием про эвристику «последний применённый query».

## Discovered patterns

- **`buildSearchAdsFilterParamsFromNormalizedQuery` + `stableSearchAdsFilterKey`** — эталон для детерминированного кеша без утечки «шумовых» значений (например полный диапазон рейтинга).
- **`parseSearchAdsListValidationError`** — единая точка для перевода Axios 400 в `errorKey`/сообщение для overlay.

## Fixes needed in existing rules

- Уточнить в `no-expo-router`/навигации, что **SearchContext** может быть источником фильтров для **не того** экрана, где открыли `CategoryFilters` — документировать guard/правило выбора query (см. `pickNormalizedSearchQueryForParentListing`).

## Tool recommendations

- Нет обязательных новых инструментов; держать контрактные Jest рядом с `api/ads` при расширении enum.
