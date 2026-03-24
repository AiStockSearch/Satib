# Archive: Home Marketing Organisms

**Task ID**: `home-marketing-organisms`  
**Archived at**: 2026-03-19T1525  
**Complexity**: L2  
**Scope**: `satib` — миграция `HomeContent` на глобальные `Marketing*` организмы, фиксация решений и тестового покрытия.

## Summary

Задача заархивирована как snapshot фазы RESULT/DOCS: основные маркетинговые секции в `HomeContent` переключены на reusable `Marketing*` блоки, добавлены reflect-артефакты (ADR + R&D + reflection), а незавершенные части выделены в backlog.

## Problem

Локальные `Home*Block` ограничивали переиспользование UI и увеличивали риск дублирования/расхождения контрактов props и тестов.

## Requirements

- Перенести композицию `HomeContent` на глобальные `Marketing*` организмы.
- Зафиксировать архитектурное решение и исследование trade-offs.
- Поддерживать snapshot-историю через Memory Bank archive без перемещения оригиналов.

## Implementation (archived state)

- Зафиксирован RFC задачи: `rfc-home-marketing-organisms-2026-03-19T1525.md`
- Зафиксирован reflection: `reflection-home-marketing-organisms-2026-03-19T1525.md`
- Зафиксирован ADR: `adr-20260319-home-marketing-import-boundary-2026-03-19T1525.md`
- Зафиксирован R&D: `rnd-home-marketing-organisms-2026-03-19T1525.md`
- Добавлены snapshot-копии состояния Memory Bank:
  - `tasks-2026-03-19T1525.md`
  - `progress-2026-03-19T1525.md`
  - `activeContext-2026-03-19T1525.md`
  - `decisionLog-2026-03-19T1525.md`

## Testing

- Наличие unit/integration coverage подтверждено в snapshot-документах:
  - organism tests: `satib/components/Organisms/Marketing/*/*.test.tsx`
  - integration composition: `satib/screens/Home/components/HomeContent.integration.test.tsx`
- Открытый gap, вынесенный в backlog: `.maestro` e2e для Home primary flow.

## Lessons Learned

- Для UI-migration критично сразу фиксировать integration-level DoD (импорты, fixtures, CTA assertions).
- Нельзя оставлять временные cross-feature зависимости в финальной композиции экрана.

## Impact

- Позитив: единый reusable слой маркетинговых блоков и снижение дублирования в screen-слое.
- Остаточный риск: требуется финальный cleanup (`NotFoundFooter` dependency, e2e, доп. coverage контактов).

## References

- Reflection: `memory-bank/reflection/reflection-home-marketing-organisms-2026-03-19.md`
- RFC: `memory-bank/rfc/rfc-home-marketing-organisms.md`
- ADR: `memory-bank/decisions/adr-20260319-home-marketing-import-boundary.md`
- R&D: `memory-bank/creative/rnd-home-marketing-organisms.md`

## Notes

Это архив-снапшот. Оригиналы документов остаются в `memory-bank/`.
