# R&D: Home marketing organisms migration

**Date**: 2026-03-19  
**Task ID**: `home-marketing-organisms`

---

## Problem

Нужно снизить дублирование и закрепить масштабируемый способ сборки маркетинговых экранов в `satib`, сохранив простую интеграцию на уровне screen composition.

---

## Options Compared

### Option A: Local screen blocks only (`Home*Block`)

- **Pros**:
  - Быстрые локальные изменения.
  - Минимум миграций.
- **Cons**:
  - Плохое переиспользование между экранами.
  - Дубли тестов/фикстур и стилей.
  - Рост технического долга при расширении продукта.

### Option B: Shared marketing organisms (`Marketing*`) — chosen

- **Pros**:
  - Единый reusable слой.
  - Четкая граница public API через `index.ts`.
  - Проще поддерживать test fixtures и unit tests.
- **Cons**:
  - Требуется миграция импортов и пост-cleanup.
  - Переходный период с возможной смешанной композицией.

### Option C: Hybrid wrappers (screen wrappers over shared blocks)

- **Pros**:
  - Позволяет incremental migration без резких изменений.
- **Cons**:
  - Риск "вечных wrapper-файлов".
  - Дополнительная сложность по сравнению с прямым импортом `Marketing*`.

---

## Evaluation Criteria

- Reuse potential across screens
- Integration complexity in current sprint
- Testability (fixtures + RNTL)
- Long-term maintainability

---

## Outcome

Выбран **Option B** с коротким переходным периодом: `HomeContent` переключается на `Marketing*` импорты, затем выполняется cleanup локальных дублей.

---

## Trade-offs Accepted

- Краткосрочно принимается смешанное состояние (часть legacy остается до полной миграции).
- Дополнительная работа на integration-level тестах и документации считается оправданной для снижения будущей стоимости поддержки.

---

## Implementation Notes

- Использовать только публичные импорты организмов.
- В `HomeContent.integration.*` держать сценарии:
  - default,
  - many items,
  - sparse/empty sections.
- До финализации миграции явно отслеживать временные cross-feature зависимости.

---

## Recommendation for next iterations

1. Добавить `MarketingContactsBlock` test/fixture coverage на пустые/длинные списки.
2. Добавить `.maestro` сценарий Home primary flow.
3. После cleanup локальных блоков обновить RFC status до complete.
