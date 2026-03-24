# R&D: modal fixtures smoke-runner strategy

## Problem

Нужен быстрый и повторяемый способ проверить, что весь набор modal fixtures рендерится без падений после изменений в modal stack.

## Options

### 1) Только компонентные fixture tests

**Плюсы:**
- Локальная изоляция.

**Минусы:**
- Нет единого “all fixtures” сигнала.
- Выше риск пропустить регрессию в одном из fixture пакетов.

### 2) Aggregated smoke-runner (chosen)

**Плюсы:**
- Один запуск, полный охват modal fixtures.
- Удобно как быстрый pre-merge чек.

**Минусы:**
- Нужна расширенная mock-изоляция.
- Может быть шум по async warnings.

### 3) Только ручной Cosmos smoke

**Плюсы:**
- Визуально реалистично.

**Минусы:**
- Неавтоматизировано и медленнее.
- Хуже воспроизводимость в CI.

## Evaluation Criteria

- Скорость запуска.
- Полнота покрытия.
- Стабильность в CI.
- Простота сопровождения.

## Comparison Summary

- Option 1 хорош для unit-уровня, но не решает задачу aggregate-check.
- Option 3 полезен как доп. ручной уровень, но не заменяет автоматизацию.
- Option 2 дает лучший баланс для текущего объема modal fixtures.

## Recommendation

Использовать **Option 2** как baseline:

- держать aggregated smoke-test в `components/Modal`;
- оставлять per-component tests как детализированный слой;
- отдельно отслеживать warning hygiene по виртуализированным спискам.

## Trade-offs Accepted

- Принимаем необходимость общего mock-набора.
- Принимаем текущие non-blocking `act(...)` warnings как временный технический долг.

## Implementation Notes

- Мокать одновременно `@/wrapper/Modal` и `@/wrapper/Modal/wrapper.modal` для устойчивости импортных путей.
- Для `PaymentMethodModal` обязательно мокать `ModalDraftWrapper` + `SmoothToggleSwitch`.
