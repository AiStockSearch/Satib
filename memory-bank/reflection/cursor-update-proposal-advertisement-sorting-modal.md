# Cursor Update Proposal — advertisement-sorting-modal

## New Rules Recommended

- Добавить правило для sorting flows: если UI-сортировка вводится до API-контракта, логика должна быть вынесена в pure helper + покрыта unit tests.
- Добавить правило синхронизации testIDs между RN UI и Maestro (anti-drift check).

## Template Improvements

- Обновить шаблон экрана-листинга:
  - optional `sortKey` state,
  - mapping modal option id -> domain key,
  - выделенный `*.sorting.utils.ts`.
- Добавить шаблон теста table-driven для сортировки (`option -> expected order/label`).

## Discovered Patterns

- Паттерн “modal select -> connected state -> derived list -> updated label” хорошо ложится на triple-split и не требует глобального store.
- Для screen-тестов с nested navigation-aware items нужно изолировать list item mock, иначе тесты зависят от `NavigationContainer`.
- Для интерактивных модалок полезно иметь тройку артефактов сразу:
  - integration test,
  - fixture states,
  - maestro primary flow.

## Fixes Needed

- Текущие правила не явно требуют обновления `.maestro` сценариев при смене `testID` в UI.
- В `activeContext.md` контекст “Current Feature” может отставать от фактической активной задачи; нужен более строгий sync после `/sync_rfc`.

## Tool Recommendations

- Для `/test-integration` добавить встроенную проверку:
  - есть ли в проекте `.maestro` сценарий для данного flow,
  - совпадают ли ключевые `testID` с текущим UI.
