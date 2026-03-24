## ADR: Modal System Unification

### Status
Accepted

### Context

В `satib/components/Modal` присутствуют повторяющиеся UI-паттерны, разная типографика и неоднородные контракты пропсов/иконок. Это увеличивает стоимость поддержки и повышает риск регрессий.

### Decision

1. Ввести shared слой молекул:
   - `ModalAppHeader`
   - `ModalButton` / `ModalButtonRow`
   - `ModalOptionRow`
   - `ModalState`
2. Зафиксировать button-contract:
   - `sm=38`, `md=40`,
   - primary text bold.
3. Зафиксировать close-contract:
   - `showCloseButton?: boolean`
   - `closeLabel?: string`
4. Вынести modal assets/utils в отдельные слои и использовать публичные exports.
5. Выполнить staged migration иконок с `expo-symbols` на SVG contract.

### Consequences

- Плюсы:
  - меньше дублирования,
  - единая визуальная система модалок,
  - стабильнее тестирование и fixture coverage.
- Минусы:
  - временный hybrid-период миграции,
  - необходимость поддерживать backward compatibility `testID` и пропсов.

### Alternatives considered

- Локальные правки в каждой модалке без shared слоя — отклонено.
- Полная переработка `ModalWrapper` до унификации модалок — отклонено как избыточный scope.
