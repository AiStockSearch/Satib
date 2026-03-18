// @command /test-integration
//
// Цель: по выбранному компоненту/фиче/flow собрать интеграционный тест-план и сгенерировать артефакты тестов
// как для UI (mobile/frontend), так и для backend (Go), используя требования из RFC, flow-check и Memory Bank.
//
// ШАГ 0. СБОР КОНТЕКСТА (МАНДАТОРНО ПЕРЕД ЛЮБОЙ ГЕНЕРАЦИЕЙ)
// - Прочитай:
//   - memory-bank/rfc/rfc-[task_id].md → Edge Cases & Acceptance Criteria, User Flows & Diagrams, API Endpoints.
//   - memory-bank/flows/flow-check-*.md для соответствующего сценария → Test Plan / Paths.
//   - memory-bank/tasks.md → активную задачу и связанные микротаски.
// - Просканируй:
//   - docs/, requirements/ или README в папке компонента на предмет User Stories и дополнительных edge cases.
//   - Для mobile/frontend: существующие .fixture.tsx, .maestro/*.yaml, тесты RNTL/Jest.
//   - Для backend (Go): существующие *_test.go (unit и integration) и, если есть, тестовые helpers.
//
// ШАГ 1. ПОИСК ТЕСТ-КЕЙСОВ И ТРЕБОВАНИЙ
// - Объедини требования/кейсы из:
//   - RFC (Edge Cases & Acceptance Criteria, User Flows),
//   - flow-check (Test Plan / Paths),
//   - product/UX-доков (docs/requirements),
//   - API-контрактов (TS types, Go structs, .proto, ошибки 4xx/5xx).
// - Сначала выведи краткий список тест-кейсов (Summary), например:
//   "1. Успешный вход; 2. Ошибка валидации email; 3. Обработка 401; 4. Потеря сети при submit".
//
// ШАГ 2. АНАЛИЗ СУЩЕСТВУЮЩИХ ПАТТЕРНОВ
// - Для mobile/frontend:
//   - Найди уже существующие .fixture.tsx (Cosmos/Storybook-аналоги) и .maestro/*.yaml, чтобы соблюдать единый стиль (Providers, testIDs).
//   - Проверь MSW handlers (например GlobalHandlers.ts), чтобы не дублировать моки базовых запросов (например, профиль пользователя).
// - Для backend (Go):
//   - Найди *_test.go рядом с целевыми handlers/services.
//   - Посмотри, как заданы table-driven tests, какие helpers используются для setup/teardown.
//
// ШАГ 3. ГЕНЕРАЦИЯ ТЕСТ-ПЛАНА (Summary → конкретные артефакты)
// - После вывода текстового списка test cases, предложи конкретные артефакты:
//   A) UI / mobile/frontend:
//      a) [Component].fixture.tsx — стейты для Cosmos/Storybook (happy/empty/error/loading).
//      b) [Component].test.tsx — Jest + React Native Testing Library (используют те же пропсы/фикстуры).
//      c) [flow].yaml — Maestro-сценарий по основному тестовому пути (из flow-check / RFC).
//      d) handlers.ts — MSW-обработчики для специфичных ответов API (если нужны отдельные моки).
//   B) Backend (Go):
//      e) [package]_test.go — unit tests (table-driven) для ключевых функций/handlers.
//      f) integration_test.go или эквивалент — интеграционные тесты для сквозного сценария (по основному тестовому пути).
//
// - В ответе:
//   - сначала дай структуру тест-плана (список кейсов + какие артефакты их покрывают),
//   - затем предложи/сгенерируй skeleton-код для соответствующих файлов (без прямого создания файлов, если пользователь не просил).
//
// ШАГ 4. СВЯЗЬ С REFLECT
// - Отдельно пометь, какие тестовые артефакты были:
//   - уже существующими (перечислить),
//   - новыми или обновлёнными (список).
// - Эти данные должны быть использованы в `/reflect` как основа для раздела "Testing & Coverage":
//   - какие flows/кейсы покрыты;
//   - какие ещё остаются непокрытыми (и должны попасть в Backlog).