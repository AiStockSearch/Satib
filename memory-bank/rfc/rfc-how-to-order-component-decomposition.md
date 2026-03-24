# RFC: HowToOrder component decomposition

**Task ID:** `how-to-order-component-decomposition`  
**Date created:** 2026-03-19  
**Last synced:** 2026-03-19 06:00  
**Status:** done  
**Complexity:** Level 1

---

## Summary
Экран `HowToOrder` был перегружен в одном файле `HowToOrderContent.tsx`: в нем одновременно находились данные, локальные блоки UI и композиция страницы. Цель задачи — декомпозировать экран на переиспользуемые и тестопригодные компоненты с сохранением текущего поведения и визуала. В результате `HowToOrderContent` стал тонким composition-слоем, а самостоятельные блоки и контент вынесены в отдельные файлы.

## Business Requirements
- Сохранить текущее поведение и контент экрана `HowToOrder` без регрессии.
- Упростить поддержку: разделить данные, секции и карточки на независимые компоненты.
- Подготовить экран к расширению (добавление новых секций/контента без роста монолита).

## Scope & Impact Analysis
- Обновлен: `satib/screens/HowToOrder/components/HowToOrderContent.tsx`
- Добавлены:
  - `satib/screens/HowToOrder/components/HowToOrder.data.ts`
  - `satib/screens/HowToOrder/components/InfoNote.tsx`
  - `satib/screens/HowToOrder/components/HowToOrderStepSection.tsx`
  - `satib/screens/HowToOrder/components/HowToOrderSupportCard.tsx`
  - `satib/screens/HowToOrder/components/HowToOrderHeader.tsx`
- Риск регрессии: низкий, так как изменена структура компонентов без изменения навигационного контракта и внешних пропсов.

## Data Contracts & Types
- Контракт props у `HowToOrderContent` сохранен:
  - `title`, `supportTitle`, `supportDescription`, `supportButtonLabel`, `onPressBack`.
- Контентные структуры вынесены в `HowToOrder.data.ts`:
  - `StepCard`
  - `STEP_CARDS`
  - `IMPORTANT_BULLETS`
  - `supportImageUri`
- API/storage/navigation контракты в задаче не менялись.

## Edge Cases & Acceptance Criteria
- Экран продолжает рендерить все 5 секций и обе инфо-заметки в прежнем порядке.
- Кнопка назад сохраняет `testID='how-to-order-back-button'`.
- Кнопка поддержки сохраняет `testID='how-to-order-support-button'`.
- Линтер не сообщает новых ошибок по измененным файлам.

## User Flows & Diagrams
- Пользовательский поток не менялся: просмотр инструкции -> переход назад / переход в поддержку.
- Диаграммы не требуются (UI refactor без изменения сценариев).

## Architecture Decisions
- Decision 1: отделить контентные данные (`STEP_CARDS`, `IMPORTANT_BULLETS`) от JSX-композиции.
- Decision 2: выделить самостоятельные блоки UI (header/note/step/support card) в отдельные компоненты.
- Decision 3: оставить `HowToOrderContent` как composition-only слой.

## R&D References
- Нет.

## Execution Plan (Microtasks)
| # | Microtask | Depends on | Owner | Status |
|---|-----------|------------|-------|--------|
| M1 | Вынести данные в `HowToOrder.data.ts` | — | mobile | [x] |
| M2 | Вынести `InfoNote` в отдельный компонент | M1 | mobile | [x] |
| M3 | Вынести step-секцию в `HowToOrderStepSection` | M1 | mobile | [x] |
| M4 | Вынести карточку поддержки в `HowToOrderSupportCard` | M1 | mobile | [x] |
| M5 | Вынести header в `HowToOrderHeader` и упростить `HowToOrderContent` | M2,M3,M4 | mobile | [x] |

## Open Questions
- Нет.

## Coverage Checklist
- [x] step1_business: требования зафиксированы
- [x] step2_scan: затронутые файлы перечислены
- [x] step3_data: контракты и типы указаны
- [x] step4_edge: edge cases и acceptance criteria добавлены
- [x] RFC self-contained и пригоден для восстановления контекста
