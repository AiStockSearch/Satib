# TASK ARCHIVE: searchable-list-modal-followup

## METADATA
- Task ID: `searchable-list-modal-followup`
- Date: 2026-03-24
- Complexity: L3
- Archive path: `memory-bank/archive/2026-03-24T2253-searchable-list-modal-followup/`
- Archive type: checkpoint archive (M7 moved to backlog)
- Parent RFC context: `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md`

## SUMMARY
Выполнен UX/runtime follow-up для `SearchableListModal`: стабилизировано поведение при открытой клавиатуре, убрано конфликтующее keyboard-компенсирование, реализован deterministic regrouping для multi-select (`Выбрано` / `Не выбрано`).

## PROBLEM
В long-list сценариях с активной клавиатурой появлялись регрессии: обрезание последних элементов, уход header в unsafe area, мерцание при фокусе input.

## REQUIREMENTS
- Удерживать header/close в видимой области модалки.
- Делать keyboard compensation без визуального “прыгания” контейнера.
- Обеспечить видимость нижних элементов списка.
- В `multi` режиме поднять selected элементы вверх с явными секциями.

## IMPLEMENTATION
- Обновлены:
  - `satib/components/Modal/SearchableListModal/SearchableListModal.screen.tsx`
  - `satib/components/Modal/SearchableListModal/SearchableListModal.styles.ts`
  - `satib/wrapper/Modal/wrapper.gesture.tsx`
  - `satib/wrapper/Modal/styles.tsx`
- Принята архитектура:
  - фиксированный контейнер модалки,
  - keyboard-aware адаптация `FlatList` viewport в screen-слое,
  - dynamic bottom padding списка для last-item visibility.

## TESTING
- Unit/integration targets (Jest + RNTL):
  - `satib/components/Modal/SearchableListModal/SearchableListModal.screen.test.tsx`
  - `satib/components/Modal/SearchableListModal/SearchableListModal.fixture.test.tsx`
  - `satib/wrapper/Modal/wrapper.modal.test.tsx`
- Validation (targeted run): passed.
- Lint checks (`ReadLints`) по затронутым modal/wrapper файлам: passed.

## LESSONS LEARNED
- Для bottom-sheet + searchable-list стабильнее сокращать list viewport, чем сдвигать весь контейнер.
- Keyboard logic должна иметь единый source of truth; двойная компенсация порождает flicker и race-layout.
- Для UX follow-up обязательно держать fixture-сценарий длинного списка как постоянный regression marker.

## IMPACT
- Улучшен UX длинных списков в модалках выбора.
- Снижен риск регрессий по safe-area и keyboard overlay.
- Подготовлена база для переиспользуемого keyboard viewport helper в следующих modal flows.

## RELATED FLOW (optional)
- Related modal architecture:
  - `memory-bank/rfc/rfc-modal-system-unification-2026-03-24.md`

## REFERENCES
- Reflection snapshot: `reflection-searchable-list-modal-followup-2026-03-24-snapshot.md`
- ADR snapshot: `adr-20260324-searchable-list-modal-keyboard-viewport-snapshot.md`
- R&D snapshot: `rnd-searchable-list-modal-keyboard-behavior-snapshot.md`
- Cursor proposal snapshot: `cursor-update-proposal-searchable-list-modal-followup-2026-03-24-snapshot.md`
- RFC snapshot: `rfc-modal-system-unification-searchable-list-followup-snapshot.md`
- Task snapshot: `tasks-2026-03-24-searchable-list-modal-followup.md`
- Progress snapshot: `progress-2026-03-24-searchable-list-modal-followup.md`
