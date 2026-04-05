# ADR-20260406: Satib — слойная интеграция и порядок Conventional Commits

## Status
Accepted

## Context
В ветке накопились изменения из нескольких завершённых направлений (Crystal / SC-M*, чаты, Cosmos-волны, уведомления, декомпозиция экранов). Перед review и merge нужна **история `git log`**, по которой видно слои и зависимости, а не один непрозрачный squash.

Параллельно в коде закреплены паттерны: **токены темы** до UI, **expo-linear-gradient** для карточки поддержки, **превью объявления** в строке чата из снимка объявления API, **опциональный `listingId`** у `ChatDialog` для контекста из карточки.

## Decision
1. **Порядок коммитов в `satib/`:** сначала инфраструктура, затем снизу вверх по зависимостям: `chore` (manifest/lockfile) → `chore(test)` (Jest) → `feat(theme)` → `refactor(ui)` (общие компоненты) → доменные `fix`/`feat` (notifications, navigation) → крупные фичи (chats, map picker, reviews, real estate, ads, payments) → сквозные экраны и shell → тесты модалок → `chore(i18n)`.
2. **Scope в сообщениях:** использовать узкие области (`satib-chats`, `satib-theme`, `satib-navigation`, …) или префикс `satib-*` в описании тела; subject — императив на английском (Conventional Commits).
3. **Превью объявления в списке чатов:** визуальный «аватар» строки при наличии `imageUrl` в снимке объявления — **миниатюра товара**, не портрет собеседника; источник — DTO чата / `ChatAdSnapshotDto`.

## Alternatives Considered

### Option 1: Один squash-коммит
- **Description:** весь `satib/` одним коммитом на merge.
- **Pros:** простой линейный вид в main.
- **Cons:** невозможно `git bisect` и точечный `git revert` по фиче; review затруднён.

### Option 2: Коммиты только по продуктовым эпикам без слоёв
- **Description:** например отдельно «чаты», «отзывы», без отдельного theme/deps.
- **Pros:** ближе к продуктовой карте.
- **Cons:** нарушается порядок зависимостей (UI до токенов); при частичном откате ломается сборка.

### Option 3: Слойная схема (выбрано)
- **Description:** см. § Decision; каждый коммит остаётся собираемым вместе с предыдущими на момент merge-ветки.
- **Pros:** читаемая история, соответствие Clean Architecture / «снизу вверх».
- **Cons:** больше коммитов; нужна дисциплина при следующих больших ветках.

## Consequences
- **Positive:** проще ревью по слоям; явная связь deps → theme → features; документация решения для агентов и людей.
- **Negative:** при конфликтах rebase приходится сохранять смысловой порядок.
- **Risks:** если в будущем смешивать несвязанные фичи в одной ветке без такого плана — история снова станет шумной.

## References
- Код (примеры): `satib/theme/restyleTheme.ts`, `satib/screens/Chats/`, `satib/screens/ChatDialog/`, `satib/navigation/types.ts`, `satib/core/notifications/resolveNotificationActionUrl.ts`
- Процесс: `memory-bank/reflection/reflection-satib-integrated-ship-2026-04-06.md`
- R&D: `memory-bank/creative/rnd-satib-multi-feature-branch-integration-2026-04-06.md`
- Связанные ADR: `adr-20260404-notifications-action-url-deeplink.md`, `adr-20260405-chat-dialog-keyboard-read-receipts.md`, `adr-20260406-details-chat-preview-react-query-sync.md`
