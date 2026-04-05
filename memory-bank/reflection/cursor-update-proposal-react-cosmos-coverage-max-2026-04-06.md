# Cursor Update Proposal — `react-cosmos-coverage-max-2026-04-06`

На основе эпика v1 (волны **CC-W1–W4**, **CC-Z.1** defer, Jest-агрегаторы в `satib/cosmos/`).

## New Rules Recommended

- В **playbook / SC-M7**: одна строка — «новая волна Cosmos max coverage: обновить hub-строки → фикстуры → `satib/cosmos/cc-wN-…` + мок `expo-symbols` при `SymbolView`».
- Для **smoke Jest** фикстур: явно разрешить **узкие моки** нативных оболочек (`ModalWrapper`), если документировано в комментарии теста и цель — только mount-smoke.

## Template Improvements

- Сниппет **default export object** для `*.fixture.tsx` (уже в `systemPatterns` — проверить, что ссылка на **voluntary subset** `jestMount` в hub есть в чеклисте PR).

## Discovered Patterns

- **`it.each` + именованные кейсы** в агрегаторе — быстрый сигнал, какая фикстура упала.
- **`defer` в той же таблице**, что и `yes`, — снимает необходимость отдельного «мертвого» allowlist для 40+ путей.

## Fixes Needed

- При появлении **ещё одной** волны с `ModalWrapper` в smoke — вынести **полифилл `clearImmediate`/`setImmediate`** в `jest.setup.ts` вместо копирования мока `ModalWrapper` (см. Backlog).

## Tool Recommendations

- Без изменений; опционально — скрипт `rg` для проверки «в hub есть строка для каждого нового `*.tsx` в scope» (out of scope v1).
