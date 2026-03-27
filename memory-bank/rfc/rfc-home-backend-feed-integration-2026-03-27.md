# RFC: Home backend feed integration (ads + categories)

**Task ID**: `home-backend-feed-integration-2026-03-27`  
**Phase**: RESULT  
**Last updated**: 2026-03-27  
**Status**: implemented

---

## Problem / Goal

Экран `satib/screens/Home` использовал mock-only данные (`HomeSectionListMockBuilder`) для блоков:

- категории;
- популярные предложения;
- для вас;
- рекомендации для вас.

Цель: подключить backend-данные из ads-service и categories-service, сохранив текущий контракт `HomeViewModel` и визуальную композицию `Home.screen`.

---

## Scope

- `GET /serverApi/ads/recommended` -> `featuredItems` (блок "Для вас")
- `GET /serverApi/ads` -> `accordionItems` и `recommendationsItems`
- `GET /serverApi/categories/tree` + `GET /serverApi/categories/{id}` -> `categories`
- fallback на `HomeSectionListMockBuilder` при ошибках/пустом ответе

---

## Non-goals

- Полный переразбор архитектуры Home в отдельный domain/use-case слой.
- Изменение UI-разметки `Home.screen`.
- Добавление новых экранов или маршрутов под категории.

---

## Data flow

```mermaid
flowchart TD
  A[Home.connected] --> B[useHomeBackendViewModel]
  B --> C[adsApi.getRecommendedAds]
  B --> D[adsApi.getAds]
  B --> E[categoriesApi.getCategoriesTree]
  E --> F[categoriesApi.getCategoryById]
  C --> G[mapAdToHomeItem]
  D --> G
  F --> H[map categories -> HomeCategory]
  G --> I[HomeViewModel]
  H --> I
  J[HomeSectionListMockBuilder fallback] --> I
  I --> K[Home.screen organisms]
```

---

## Acceptance criteria

- Home использует backend hook вместо mock hook в connected-слое.
- В ads API есть методы `getAds` и `getRecommendedAds`.
- В API-слое есть client для categories (`tree`, `byId`).
- Блоки "Для вас" и "Рекомендации для вас" ограничены `120` элементами.
- При ошибках API экран не падает и отображает fallback VM.
- Таргетные проверки (`ReadLints`, `Home.screen.test.tsx`) проходят.

---

## Edge cases

- Пустой ответ `ads/recommended` -> используется fallback `featuredItems`.
- Пустой ответ `ads` -> fallback для `accordionItems`/`recommendationsItems`.
- Пустой/дефектный `categories/tree` -> fallback категории из mock builder.
- Отсутствие `title/price/photo` в объявлении -> безопасные дефолты в маппере.

---

## Implementation notes

- Лимиты:
  - `HOME_FEATURED_LIMIT = 120`
  - `HOME_RECOMMENDATIONS_LIMIT = 120`
  - общий запрос `/ads` для Home: `limit=120`
- Для categories карточка категории получает offer из `GET /ads?categoryId=...&limit=1`, либо fallback-offer.
- Новые API-модули и типы не ломают существующие вызовы `adsApi`.
