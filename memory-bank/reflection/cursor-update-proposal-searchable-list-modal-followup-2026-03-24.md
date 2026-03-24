# Cursor Update Proposal — searchable-list-modal-followup-2026-03-24

## New Rules Recommended
- Для bottom-sheet + long-list модалок запрещать двойную keyboard-компенсацию одновременно в wrapper и screen.
- Ввести guideline: при наличии input + list в модалке keyboard должен сокращать `FlatList` viewport, а не сдвигать весь контейнер.
- Добавить check на safe-area header visibility (title + close tappable) как обязательный acceptance критерий.

## Template Improvements
- Обновить шаблон searchable modal:
  - constants для `modalHeightRatio`, `reservedHeight`, `minListHeight`,
  - `listMaxHeight` расчет через keyboard state,
  - dynamic `contentContainerStyle.paddingBottom`.
- Добавить шаблон fixture-сценариев:
  - long list + keyboard open,
  - multi-select regroup (`selected top`),
  - empty/error/loading в одном наборе.

## Discovered Patterns
- Наиболее устойчивый паттерн: static container + keyboard-aware list viewport.
- Для multi-select UX лучше детерминированно группировать элементы (selected/unselected) без изменения payload semantics.
- Тонкая подстройка отступов эффективнее глобального изменения высоты контейнера в keyboard-сценариях.

## Fixes Needed
- В текущих правилах недостаточно явно описан keyboard contract для bottom-sheet searchable модалок.
- Нет явного требования к callback-compatibility тестам при UX-рефакторинге (случай M7).

## Tooling/Process Recommendations
- Добавить обязательный targeted test command для searchable modal follow-up:
  - `SearchableListModal.screen.test.tsx`
  - `SearchableListModal.fixture.test.tsx`
  - `wrapper/Modal/wrapper.modal.test.tsx`
- Добавить mini QA checklist в docs: Dynamic Island, small-height devices, RU/EN keyboard, last-row visibility.
