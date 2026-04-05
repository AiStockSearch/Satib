# Cursor Update Proposal — `satib-integrated-ship-2026-04-06`

## New rules recommended
- **Короткое правило «слойные коммиты в satib»:** при ветке с >10 затронутыми пакетами в `satib/` — порядок: `package.json`/lockfile → Jest → `restyleTheme` → `components/*` → `core/*` / `navigation/*` → `screens/<feature>` → `locales`. Указать ссылку на ADR `adr-20260406-satib-layered-conventional-commits.md`.
- В skill **rn-conventional-commits** (или playbook): пример multi-scope серии для одной ветки.

## Template improvements
- Чеклист **pre-merge** для мобильных веток: «untracked подфичи закоммичены с родительской фичей»; «нет отдельного коммита только с `types.ts`, если он половина навигации и половина другой фичи» — пояснить исключения.

## Discovered patterns
- **Listing thumbnail в чат-листе:** продуктово это превью **объявления**; именование `productThumbUri` / поле из `ChatAdSnapshotDto` снижает путаницу с `avatar`.
- **Cosmos фикстуры чатов:** варианты `OnChatsListRow`, `LongCopy` для `ChatSupportCard` дают контекст без ручного склеивания в UI.

## Fixes needed in existing rules
- В **production-ready-feature-modeling** или **file-structure**: одна строка — при добавлении `expo-linear-gradient` новые экранные градиенты через **токены темы**, не inline hex в компоненте.

## Tool recommendations
- Опционально: `commitlint` с scope enum для `satib-*` — только если команда готова к жёсткой дисциплине на всех ветках.
