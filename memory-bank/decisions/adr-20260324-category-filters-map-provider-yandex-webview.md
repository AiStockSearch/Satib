# ADR-20260324: Map Provider for Category Filters

**Статус**: Accepted  
**Дата**: 2026-03-24

## Context

Для экрана фильтрации объявлений (`CategoryFilters`) нужен выбор локации через карту.  
Бизнес-ограничение: **не использовать Google Maps provider**.  
Требуется быстрый запуск и контролируемый migration path.

## Decision

Принято решение:

1. Использовать **Yandex Maps** как приоритетный provider для map picker.
2. Поддерживать **WebView map mode** как fallback/временную альтернативу.
3. На первом этапе хранить выбранные фильтры во **временном состоянии экрана**.
4. На `Apply` показывать собранный payload в JSON (Alert/Toast) для быстрой валидации UX-потока.

## Consequences

### Positive
- Соответствие бизнес-ограничению (без Google).
- Возможность ship быстрее благодаря WebView fallback.
- Прозрачный дебаг фильтров через JSON payload.

### Negative
- Поддержка двух map flows (Yandex + WebView) увеличивает сложность.
- Нужна унификация контракта результата выбора точки.

## Implementation Notes

- В `CategoryFilters` добавить source labels:
  - Yandex map;
  - WebView map;
  - geolocation;
  - list selection.
- Контракт результата:
  - `source`;
  - `coordinates` (`lat`, `lng`);
  - `address`;
  - `radius` (опционально).
- API интеграция и persist в storage — отдельным ADR после стабилизации UX.
