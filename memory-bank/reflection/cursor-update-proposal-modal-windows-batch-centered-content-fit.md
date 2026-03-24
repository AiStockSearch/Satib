# Cursor Update Proposal — modal-windows-batch-centered-content-fit

## New Rules Recommended

- Для изменений `ModalWrapper` обязателен contract update в `satib/docs/modal-patterns.md`.
- Для centered modal behavior обязательны regression tests на оба пути:
  - content-fit default;
  - explicit scroll opt-in.

## Template Improvements

- Добавить в шаблон modal wrapper test готовые моки:
  - `StatusBar` stub;
  - Reanimated lightweight mock;
  - gesture-handler mock.
- Добавить шаблон fixture-файла для wrapper-level компонентов (`compact + long` сценарии по умолчанию).

## Discovered Patterns

- В branch-sensitive UI wrappers полезно явно маркировать критические render-пути через `testID`.
- Для UX-контрактов wrapper-слоя лучше использовать explicit default + explicit opt-in, чем implicit универсальный режим.

## Fixes Needed

- В существующих правилах modal-паттернов стоит явно прописать centered contract (`withCenter`, `useScrollView`, `bottomSheet`).
- Добавить правило на единый helper/polyfill для modal тестов, чтобы не дублировать локальные runtime фиксы.

## Tooling Suggestions

- Рассмотреть добавление общего test helper файла для modal runtime mocks (`satib/test-utils/modalTestRuntime.ts`).
- Добавить таргетный npm script для modal wrapper regression suite.
