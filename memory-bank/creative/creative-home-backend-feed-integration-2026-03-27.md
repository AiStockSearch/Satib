# Creative: Home backend feed integration

**Date**: 2026-03-27  
**Task ID**: `home-backend-feed-integration-2026-03-27`  
**Phase**: PLAN (creative)

## Context

Нужно перевести `satib/screens/Home` с мокового `HomeSectionListMockBuilder` на реальные данные:

- ads-service: `GET /serverApi/ads/recommended`, `GET /serverApi/ads`
- categories-service: `GET /serverApi/categories/tree`, `GET /serverApi/categories/{id}`

И сохранить текущую модель `HomeViewModel`/UI-композицию без регрессии.

## Варианты

### Вариант A — Полный runtime-only VM в connected hook (recommended)

- `useHomeBackendViewModel` собирает VM из нескольких API-запросов.
- При ошибках/пустых данных автоматически fallback на mock-builder.
- UI (`Home.screen`) не меняется: получает тот же `HomeViewModel`.

**Плюсы**
- Минимальный риск регрессии экрана.
- Быстрый rollout без массового рефактора типов/компонентов.
- Прозрачная деградация при нестабильном backend.

**Минусы**
- В одном hook концентрируется orchestration-логика.

### Вариант B — Полный переход на domain-слой + отдельные use-cases

- Вынести orchestration в `features/home/domain` + data adapters.
- Hook только связывает use-cases и UI.

**Плюсы**
- Лучшее долгосрочное разделение слоев.
- Легче расширять для персонализации.

**Минусы**
- Сильно больше объём работ на текущую задачу.
- Риск задержки rollout.

### Вариант C — Частичная интеграция (только recommendations), categories оставить mock

**Плюсы**
- Самый быстрый старт.

**Минусы**
- Смешанный источник данных на одном экране.
- Долг по категориям/featured остаётся.

## Сравнение

- **Скорость доставки**: A > C > B
- **Архитектурная чистота**: B > A > C
- **Риск регрессии UI**: A > C > B
- **Стабильность при flaky API**: A > B > C

## Рекомендация

Принять **Вариант A** как план этой задачи:

1. Подключить backend-источники в `useHomeBackendViewModel`.
2. Сохранить текущий `HomeViewModel` контракт для `Home.screen`.
3. Добавить ограничение до `120` элементов для блоков “Для вас” и “Рекомендации для вас”.
4. Оставить fallback на `HomeSectionListMockBuilder` как защиту UX.

## ADR check

Новый ADR **не требуется**:

- решение укладывается в ранее принятые подходы:
  - `adr-20260326-home-feed-composition-and-grid-constants.md`
  - `adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md`
  - `adr-20260325-notifications-backend-integration.md` (React Query orchestration паттерн)

## План реализации (microtasks)

- [ ] M1. Расширить `satib/api/ads/*`: `getAds`, `getRecommendedAds`, typed response.
- [ ] M2. Добавить `satib/api/categories/*` c `tree` и `category by id`.
- [ ] M3. Реализовать `useHomeBackendViewModel` с маппингом DTO -> `HomeViewModel`.
- [ ] M4. Подключить hook в `Home.connected.tsx`.
- [ ] M5. Лимит `120` для featured/recommendations; fallback на mocks при ошибке.
- [ ] M6. Таргетная проверка (`ReadLints`, `Home.screen.test.tsx`), sync docs.
