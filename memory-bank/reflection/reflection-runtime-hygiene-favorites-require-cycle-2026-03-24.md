# Reflection: runtime-hygiene-favorites-require-cycle

**Date**: 2026-03-24  
**Task ID**: `runtime-hygiene-favorites-require-cycle`  
**Complexity**: L1  
**Phase**: DOCS

## Summary

Исправлен runtime warning `Require cycle: FavoritesContent -> WrapperFlatList -> FavoritesContent` через вынос общих стилей в отдельный модуль `FavoritesContent.styles.ts`.

## What Went Well

- Фикс локализован в 3 файлах и не затронул бизнес-логику.
- Тесты `FavoritesContent` и `WrapperFlatList` прошли без дополнительных изменений сценариев.

## Challenges

- Нужно было убрать цикл без изменения публичного API компонентов.
- Важно было сохранить style contract, чтобы не получить визуальные регрессии.

## Lessons Learned

- Shared styles между взаимозависимыми компонентами лучше сразу хранить в отдельном файле.
- Require cycles лучше закрывать структурно (декомпозиция зависимостей), а не suppress-подходами.

## Process Improvements

- Добавить в code-review checklist пункт на проверку циклов в компонентных парах `Content <-> List`.
- При runtime warning фиксировать минимальный regression-тест набор до и после рефактора.

## Technical Improvements

- Added: `satib/screens/Favorites/components/FavoritesContent.styles.ts`.
- Updated imports:
  - `satib/screens/Favorites/components/FavoritesContent.tsx`
  - `satib/screens/Favorites/components/WrapperFlatList.tsx`

## Business Insight / New Units

Прямой бизнес-функциональности не добавлено; улучшена стабильность runtime и качество dev-loop.

## New Ideas & Opportunities

- Опционально добавить static check на import cycles в CI для критичных feature-папок.

## Risks & Vulnerabilities

- **Mitigated:** runtime warning по циклу в Favorites удален.
- **Open:** аналогичные циклы могут оставаться в других feature-папках.

## Next Steps

- При следующем technical debt цикле запустить выборочную проверку циклов по `satib/screens/*/components`.
- При необходимости добавить backlog-задачу под CI guard для import cycles.
