# Cursor Update Proposal — `home-requests-integration-2026-04-03`

## New Rules Recommended

- Для экранов с **fan-out запросов**: явный чеклист в PR — query keys включают `market`/`locale`, нет скрытого mock-first.
- **Имена маршрутов:** запретить дублирование одного `name` во вложенных стеках без префикса (например `HomeRoot` / `HomeNested`).

## Template Improvements

- Triple-split + блок «data hooks»: `screens/<Feature>/data/use*Data.ts`, `domain/*`, `hooks/use*ViewModel.ts` (ссылка на Home как пример).

## Discovered Patterns

- `refreshTokensParser` обязан жить в репозитории рядом с `authApi`, иначе коммиты с импортом ломают CI.
- Тематические коммиты по `satib/` (auth, api, screens, i18n) лучше монолита на «всё сразу».

## Fixes Needed

- Правило про **require-cycle**: для Screen/Organisms не импортировать screen из компонента, используемого этим же screen — вынести общие типы/пустые состояния в `screens/<Feature>/types` или `components` без обратной ссылки.

## Tools

- При росте Home-тестов: рассмотреть `jest --shard` в CI для ускорения.
