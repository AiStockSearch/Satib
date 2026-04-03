# Reflection — `home-requests-integration-2026-04-03`

**Дата:** 2026-04-03  
**Сложность:** Level 3  
**RFC:** `memory-bank/rfc/rfc-home-requests-integration-2026-04-03.md`  
**Связанный RFC (follow-up):** `memory-bank/rfc/rfc-home-resilient-loading-block-states-2026-03-27.md`

## Summary

Интеграция главного экрана Satib с backend: дерево категорий, рекомендации и лента объявлений через React Query, счётчик непрочитанных уведомлений, drill-down в подкатегории (`HomeSubcategories`), runtime `market`/`locale`/`version` без хардкода в Home. View-model разложена на подхуки и слои `data`/`domain`; мок-first путь для ленты убран. Добавлены интеграционные и connected-тесты.

## What Went Well

- Чёткий in-scope API inventory в RFC снизил раздувание запросов «на всякий случай».
- Декомпозиция `useHomeBackendViewModel` + отдельные `useHome*Data` упростили сопровождение и тестирование.
- Единый источник `market` (`MarketContext`) и версий API в `config` устраняют дублирование в query keys.
- Навигация drill-down с типизированными params и тестом навигации.

## Challenges

- Одновременный fan-out запросов на cold start чувствителен к сетевым таймаутам и к ошибкам refresh на бэкенде (влияет на весь экран косвенно).
- Metro предупреждает о require-cycles вокруг Home (ScreenOverlayState, AppHeader, HomeBlocksRenderers) — риск тонких багов при рефакторинге.
- Дублирование имён маршрута `Home` во вложенном стеке усложняет отладку навигации.

## Lessons Learned

- Парсер refresh и плоские логи ошибок auth должны быть в репозитории вместе с `authApi`, иначе коммиты ломают сборку.
- Тематические коммиты по `satib` упрощают ревью и откаты; OpenAPI vendor лучше держать вне основной истории фичи.

## Process Improvements

- После крупного рефактора Home — отдельный проход по «рефлексии» RFC resilient (чеклист acceptance) до закрытия эпика.
- Зафиксировать в CI минимальный набор Home-тестов при изменениях в `satib/screens/Home/**`.

## Technical Improvements

- Реализованы: `refreshTokensParser`, нормализация URL API, разделение domain-мапперов, `HomeSubcategories`, load-more для рекомендаций (cursor).

## Business Insight / New Units

- Пользователь видит актуальные категории и объявления с сервера, может уйти в подкатегории и в поиск/фильтры; бейдж уведомлений синхронизируется с инвалидацией. Открывает следующие эпики: персонализация ленты, баланс/профиль в хедере (если придёт UX), устойчивый offline/skeleton.

## New Ideas & Opportunities

- Приоритизация запросов (сначала categories, затем ads) или lazy-загрузка нижних блоков.
- Maestro-сценарии для Home при плохой сети.
- Отображение баланса/приветствия из `users` при появлении дизайн-точки (сейчас вне scope RFC).

## Risks & Vulnerabilities

| Риск | Статус |
|------|--------|
| `AUTH_REFRESH_MISSING_ACCESS_TOKEN` при несовпадении контракта refresh | Перенести на согласование с backend / парсер |
| Таймауты `/ads`, `/categories/tree` | Мониторинг, retry UX, отдельные таймауты для тяжёлых GET |
| Require-cycles Home | Открыто: рефакторинг импортов |
| Вложенные имена `Home` | Открыто: переименование route |

## Next Steps

1. Сверить поведение с `rfc-home-resilient-loading-block-states-2026-03-27.md` (initial batch, per-block UX).
2. Устранить require-cycles и предупреждение nested screen names.
3. По необходимости — отдельная задача на perf (lazy blocks, приоритет запросов).

## References

- ADR: `memory-bank/decisions/adr-20260403-home-backend-viewmodel-layering.md`
- R&D: `memory-bank/creative/rnd-home-react-query-decomposition-2026-04-03.md`
- Cursor proposal: `memory-bank/reflection/cursor-update-proposal-home-requests-integration-2026-04-03.md`
