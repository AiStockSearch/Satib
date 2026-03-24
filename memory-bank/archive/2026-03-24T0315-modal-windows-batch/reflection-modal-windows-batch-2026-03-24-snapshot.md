# Snapshot: reflection-modal-windows-batch-2026-03-24

Source: `memory-bank/reflection/reflection-modal-windows-batch-2026-03-24.md`

---

# Reflection: modal-windows-batch

## Summary
Реализован batch модальных окон (`ActionModal`, `StatusModal`, `ActivePromotionsModal`) с интеграцией в целевые экраны, добавлены Cosmos fixtures и fixture smoke-tests, стабилизированы Jest-тесты через direct imports и mocks.

## What Went Well
- Reusable modal set закрыл сценарии из макетов.
- Cosmos fixtures корректно проиндексированы.
- Regression suite прошел без новых lint ошибок.

## Challenges
- Barrel import `@/components/Modal` создавал test instability (Reanimated/Worklets side effects).
- Выявлен UX gap: centered modal height требует content-fit доработки.

## Lessons Learned
- Для connected/screen tests использовать direct imports.
- Split-паттерн модалок применять с первого шага.
- Fixture + smoke-test ускоряют визуальную и регрессионную проверку.

## Next Steps
1. Content-fit для centered modal в `ModalWrapper`.
2. Integration tests на callback behavior.
3. Unified analytics contract для modal lifecycle.
