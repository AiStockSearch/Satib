# R&D: Modal System Unification

## Goal

Определить безопасную стратегию унификации модалок в `satib/components/Modal` с минимальным регрессионным риском.

## Compared approaches

### A. Big-bang migration
- Плюсы: быстрое достижение единого результата.
- Минусы: высокий риск поломок в callbacks, styles, testID.

### B. Staged batches (selected)
- Плюсы: контролируемые изменения, проще локализовать регрессии.
- Минусы: временно существует смешанный слой старых/новых компонентов.

### C. Type-first, UI-later
- Плюсы: сначала стабильные контракты.
- Минусы: поздний визуальный эффект, дублирование дольше остается.

## Decision

Выбран подход **B** с элементами **C**:
- сначала зафиксировать типы/контракты и shared слой;
- затем мигрировать модалки пакетами;
- после каждого batch прогонять smoke + targeted tests.

## Key technical notes

- Иконки: `expo-symbols` заменяются на SVG + fallback icon для unknown names.
- Empty/Error: единый `ModalState` контракт вместо локальных реализаций.
- Buttons: фиксированные размеры (`38/40`) и единый visual contract.

## Risks & mitigations

- Риск сломать `testID` -> сохранить прежние IDs или добавить aliases.
- Риск визуального drift -> centralized typography/button styles.
- Риск partial icon migration -> staged запрет `expo-symbols` в production modal screens.
