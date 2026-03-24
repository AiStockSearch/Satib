# ADR: Home marketing import boundary and reuse strategy

**Status**: Accepted  
**Date**: 2026-03-19  
**Task ID**: `home-marketing-organisms`  
**Related RFC**: `memory-bank/rfc/rfc-home-marketing-organisms.md`

---

## Context

`HomeContent` исторически собирался из локальных `Home*Block`, что создавало дублирование и ограничивало переиспользование в других маркетинговых экранах. В рамках текущего task нужно зафиксировать стабильную границу импортов и единый слой reusable организмов.

---

## Decision

Использовать глобальные организмы из `satib/components/Organisms/Marketing/*` как единственный источник маркетинговых UI-блоков для `HomeContent` и других экранов.  
Локальные блоки в `satib/screens/Home/components` оставлять только как временные shim/legacy до полного свитча и cleanup.

---

## Options Considered

1. **Оставить локальные `Home*Block`**  
   - Плюсы: минимальные изменения прямо сейчас.  
   - Минусы: дублирование, слабое переиспользование, рост поддержки.

2. **Полный переход на `Marketing*` организмы (выбран)**  
   - Плюсы: единый public API, переиспользуемость, проще тестировать и развивать.  
   - Минусы: требует миграции импортов, чистки legacy и дополнительной проверки интеграции.

3. **Гибрид с долгосрочными локальными обертками**  
   - Плюсы: мягкая миграция.  
   - Минусы: дополнительный слой абстракции и риск "вечных временных оберток".

---

## Consequences

### Positive

- Снижается связность экранов с feature-специфичным UI.
- Ускоряются следующие маркетинговые фичи за счет повторного использования `Marketing*` блоков.
- Тесты и fixtures концентрируются рядом с переиспользуемыми компонентами.

### Negative / Trade-offs

- Нужно поддерживать переходный период и отслеживать смешанные композиции.
- Потребуется явный cleanup legacy-компонентов, чтобы не оставить дубли в кодовой базе.

---

## Implementation Notes

- Точка интеграции: `satib/screens/Home/components/HomeContent.tsx`.
- Контракты пропсов: `satib/screens/Home/Home.types.ts`.
- Изоляционные тесты: `satib/components/Organisms/Marketing/*/*.test.tsx`.
- Композиционные артефакты: `satib/screens/Home/components/HomeContent.integration.*`.

---

## Follow-up

- Убрать cross-feature dependency `HomeContent -> NotFoundFooter` через локальный или `MarketingFooterBlock`.
- Добавить e2e (`.maestro`) на primary Home flow.
