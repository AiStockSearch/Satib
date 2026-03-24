# ADR-20260324: ModalWrapper centered content-fit behavior

## Status
Accepted

## Context

После modal batch и follow-up интеграций выяснилось, что centered модалки в ряде сценариев визуально растягиваются сильнее ожидаемого из-за default scroll-path. Это ухудшало pixel-parity с макетами для compact dialog-style модалок.

Ограничения:

- нельзя ломать текущие `bottomSheet` сценарии;
- нужно сохранить поддержку длинного centered контента;
- требуется предсказуемый и документированный контракт для команды.

## Decision

Для centered режима (`withCenter=true`, `bottomSheet=false`) вводится content-fit default:

- `useScrollView=false` по умолчанию;
- для длинного centered контента используется explicit opt-in: `useScrollView={true}`.

`bottomSheet` поведение не изменяется.

## Alternatives Considered

### Option 1: Сохранить scroll-first default для centered
- **Description:** ничего не менять, оставить current behavior.
- **Pros:** нулевой риск изменений.
- **Cons:** сохраняется визуальное растяжение и нестабильная pixel-parity.

### Option 2: Content-fit default + explicit scroll opt-in (chosen)
- **Description:** centered режим по умолчанию non-scroll, scroll включается явно.
- **Pros:** predictable UX для compact modal, прозрачный контракт, минимальный blast radius.
- **Cons:** требуется явная настройка для некоторых long-content модалок.

### Option 3: Ввести отдельный API флаг только для centered высоты
- **Description:** новый проп (например `centeredContentFit`) без изменения `useScrollView`.
- **Pros:** более явная семантика на уровне API.
- **Cons:** лишняя API-сложность и дублирование уже существующего `useScrollView`.

## Consequences

- **Positive:** centered compact модалки больше не растягиваются по высоте сверх ожиданий.
- **Negative:** для long centered сценариев теперь нужно явно указывать `useScrollView={true}`.
- **Risks:** при добавлении новых centered модалок можно забыть про opt-in scroll для длинного контента.

## References

- RFC: `memory-bank/rfc/rfc-modal-windows-batch-2026-03-24.md`
- Related ADRs:
  - `memory-bank/decisions/adr-20260324-modal-windows-batch-architecture.md`
  - `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`
- Code:
  - `satib/wrapper/Modal/wrapper.modal.tsx`
  - `satib/wrapper/Modal/styles.tsx`
  - `satib/wrapper/Modal/wrapper.modal.test.tsx`
  - `satib/wrapper/Modal/wrapper.modal.fixture.tsx`
