# R&D: modal-windows-batch implementation approaches

## Problem

Нужно внедрить несколько новых модальных сценариев в mobile app быстро, консистентно и без регрессий в тестах/визуале.

## Options

### 1) Screen-local modal JSX (per-screen implementation)

**Описание:** каждая модалка реализуется прямо в конкретном экране.

**Плюсы:**
- минимальный порог входа;
- быстро для одноразового кейса.

**Минусы:**
- дублирование и divergence UI;
- трудно переиспользовать;
- сложнее поддерживать единые тесты/fixtures.

### 2) Reusable modal components under `components/Modal` (chosen)

**Описание:** каждая модалка как самостоятельный reusable компонент с split-структурой.

**Плюсы:**
- повторное использование в разных фичах;
- единый контракт и единый визуальный baseline;
- удобно покрывать Cosmos fixtures и fixture smoke-tests.

**Минусы:**
- больше wiring в connected-слое;
- нужно поддерживать четкий API и naming discipline.

### 3) One generic configurable modal engine

**Описание:** один компонент с конфигами под разные кейсы.

**Плюсы:**
- меньше компонент в дереве;
- потенциально быстрее добавлять схожие сценарии.

**Минусы:**
- рост сложности/условностей;
- хуже читабельность;
- риск превращения в "god component".

## Evaluation Criteria

- Скорость внедрения текущего объема.
- Reuse и maintainability.
- Testability (Jest + Cosmos).
- UX consistency.
- Риск runtime/test regressions.

## Comparison Summary

- Option 1 выигрывает только по стартовой скорости локально.
- Option 3 потенциально мощный, но избыточный для текущего объема и увеличивает архитектурный риск.
- Option 2 дает лучший баланс скорости, качества и сопровождения.

## Recommendation

Использовать **Option 2** как базовый паттерн:

- modal components в `satib/components/Modal/*`;
- split-структура (`types/styles/screen/connected/index`);
- обязательные fixtures + fixture smoke-tests;
- direct imports в connected tests для изоляции от broad barrel side effects.

## Trade-offs Accepted

- Принимаем дополнительный слой файлов ради стабильной масштабируемости.
- Принимаем отдельный follow-up на улучшение content-fit centered модалок в `ModalWrapper`.

## Implementation Notes

- Для тестовой стабильности избегать нецелевых импортов из общего modal barrel в unit-тестах.
- Любые новые модалки сразу добавлять в Cosmos fixture matrix.
