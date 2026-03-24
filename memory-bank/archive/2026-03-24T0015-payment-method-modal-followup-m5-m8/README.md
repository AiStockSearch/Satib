# TASK ARCHIVE: PaymentMethodModal follow-up (M5 + M8 cleanup)

## METADATA
- Task ID: `payment-method-modal-smooth-toggle` (follow-up slice)
- Date: 2026-03-24
- Complexity: L2
- Archive type: follow-up checkpoint
- Archive path: `memory-bank/archive/2026-03-24T0015-payment-method-modal-followup-m5-m8/`

## SUMMARY
Выполнен follow-up по визуальной доводке модалки оплаты (`M5`) и техническому cleanup блока `Home` из `M8`.  
Единственный открытый пункт после среза: ручная iOS-валидация в рантайме.

## PROBLEM
После архитектурного и interaction hardening требовался отдельный проход для:
- pixel-perfect правок `PaymentMethodModal`,
- cleanup временных/служебных фрагментов в `Home`,
- подготовки к финальному ручному QA.

## REQUIREMENTS
- Обновить визуальные параметры модалки под референс.
- Удалить debug/временные элементы из modal/home потока.
- Подтвердить стабильность через локальные тесты/линты.

## IMPLEMENTATION
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.styles.ts`
  - narrowed card layout, spacing and paddings cleanup.
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.screen.tsx`
  - icon rendering normalized for `xml string` + `ReactNode`.
- `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.connected.tsx`
  - debug `Alert` removed, default selectable method behavior aligned with tests.
- `satib/screens/Home/Home.screen.tsx`
  - footer style memoization + style cleanup.
- `satib/screens/Home/Home.connected.tsx`
  - temporary inline comment removed.

## TESTING
- `pnpm test -- PaymentMethodModal.integration.test.tsx PaymentMethodModal.fixture.test.tsx` ✅
- `pnpm test -- Home.screen.test.tsx Home.connected.test.tsx` ✅
- `ReadLints` for touched files ✅

## LESSONS LEARNED
- Pixel-perfect follow-up лучше вести отдельным build-срезом после стабилизации архитектуры.
- Debug side-effects в connected-слое должны удаляться сразу после диагностики.

## IMPACT
- Улучшен визуальный консистент модалки оплаты.
- Повышена чистота `Home` view/connected слоя перед финальным QA.
- Уменьшен риск локальных регрессий благодаря повторному test pass.

## REFERENCES
- RFC: `memory-bank/rfc/rfc-payment-method-modal-and-smooth-toggle-2026-03-23.md`
- Reflection: `memory-bank/reflection/reflection-payment-method-modal-smooth-toggle-2026-03-23.md`
- ADRs:
  - `memory-bank/decisions/adr-20260323-modal-draft-wrapper-forwardref.md`
  - `memory-bank/decisions/adr-20260323-bottom-sheet-gesture-thresholds.md`
