# ADR-20260324: Universal Search Modal Runtime Integration

## Status
Accepted

## Context

После внедрения `SearchableListModal` требовалось определить production-поведение для первого remote-сценария:
- где реализовать race-safe guard;
- как совместить analytics lifecycle событий с текущим no-op adapter подходом;
- как сохранить совместимость с `SortingModal`.

## Options Considered

1. **Race guard внутри `SearchableListModal`**
   - Плюсы: меньше кода в connected.
   - Минусы: смешение UI с network lifecycle, сложнее переиспользовать под разные backends.

2. **Race guard во внешнем connected (`Advertisement.connected`)** (**chosen**)
   - Плюсы: четкое разделение ответственности, проще писать сценарные тесты.
   - Минусы: повторяемость логики между будущими экранами до extraction в shared hook.

3. **Не добавлять analytics до реального SDK**
   - Плюсы: меньше изменений сейчас.
   - Минусы: теряем точки интеграции и проверяемость событиями.

## Decision

- Реализовать latest-only guard во внешнем connected-слое (`Advertisement.connected`) через `requestId` проверку.
- Добавить `searchModalAnalytics` no-op adapter с явными event contracts:
  - open, query_change, select, submit, load_more, close.
- Сохранить `SortingModal` как compat-обертку над `SearchableListModal`.

## Consequences

### Positive

- Remote race condition закрыта без усложнения UI слоя.
- Event points готовы к будущей замене no-op на реальный analytics SDK.
- Совместимость `SortingModal` подтверждена regression тестами.

### Negative

- Connected слой `Advertisement` временно стал тяжелее.
- Для новых экранов логика latest-only может повторяться до выделения shared hook.

## Related Files

- `satib/screens/advertisement-screen/Advertisement.connected.tsx`
- `satib/screens/advertisement-screen/Advertisement.connected.test.tsx`
- `satib/utils/searchModalAnalytics.ts`
- `satib/components/Modal/SortingModal/SortingModal.connected.tsx`

## Supersedes / Constraints

- Дополняет (не заменяет) `adr-20260324-universal-search-modal-architecture.md`.
