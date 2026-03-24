# Cursor Update Proposal — modal-windows-batch

## New Rules Recommended

- Для новых reusable модалок в `components/Modal` делать split-структуру по умолчанию:
  - `types/styles/screen/connected/index`.
- Для новых modal компонентов фиксировать обязательный минимум в DoD:
  - Cosmos fixture,
  - fixture smoke-test.

## Template Improvements

- Добавить шаблон `modal-split-component`:
  - базовый набор файлов;
  - пример API для primary/secondary actions;
  - пример fixture default export object с 2-3 состояниями.

## Discovered Patterns

- Direct import конкретной модалки в connected/test слое уменьшает риск подтянуть лишние runtime зависимости.
- Barrel imports для модалок полезны для app usage, но в unit-tests нужно избирательное подключение.

## Fixes Needed

- Обновить правила/плейбук: явно прописать content-fit ожидание для centered modal сценариев в `ModalWrapper`.
- Добавить guidance по test isolation при использовании Reanimated/gesture связанных оберток.

## Tooling Suggestions

- Добавить короткий checklist-команду для modal tasks:
  - verify Cosmos fixture indexing,
  - run fixture smoke-tests,
  - run targeted connected tests.
