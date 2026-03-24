# Cursor Update Proposal - universal-search-modal

## New Rules Recommended

- Для migration `legacy modal -> reusable modal` добавлять обязательный regression тест на double-close semantics.
- Для remote поиска в connected делать mandatory stale-response test (latest-only guard).

## Template Improvements

- Добавить шаблон `SearchableListModal` (types/connected/screen/styles/fixture/integration test).
- Добавить шаблон no-op analytics adapter для feature-level событий с типизированными payload.

## Discovered Patterns

- Совместимость лучше держать через compat adapter вместо расширения legacy компонента до монолита.
- Контролируемый и неконтролируемый query режимы должны быть частью единого контракта reusable modal.

## Fixes Needed

- В текущих internal playbook-шаблонах не хватает явного раздела про close reasons (`close_button`, `backdrop`, `single_select`, `submit`) для modal analytics.
- Нет стандартного guidance по extraction threshold: когда логика connected должна быть вынесена в shared hook.

## Tool Recommendations

- Добавить в build checklist автоматическую рекомендацию запуска таргетных тестов modal + screen wiring после compat migration.
