# R&D: Payments — расширенный поиск в модалке + сортировка с backend-валидацией

**Date:** 2026-04-10  
**Task:** `payments-search-sort-modal-local-backend-validation-2026-04-10`  
**Status:** final  
**Triggered by:** `/rnd`

## Research Question

Как внедрить в `Payments` расширенный поиск (по сумме, дате, номеру платежа, товару) и сортировку так, чтобы UX оставался быстрым (локальная фильтрация/сортировка), но параметры сортировки были валидируемы со стороны бэкенда?

## Constraints (non-negotiable)

- Stack: Go backend + React Native/Expo + TypeScript; navigation через React Navigation.
- Mobile (as-is): `Payments.connected.tsx` уже получает транзакции через `useUserMeBalanceQuery({ select: 'transactions', order, limit })`, где `order` ограничен `asc|desc`; поиск сейчас один строковый `searchValue` из `PaymentsSearchModal`.
- Backend (as-is): для `GET /users/me/balance` в клиентских типах доступны `order`, `cursor`, `limit`, `types`; явных query-полей для server-side text search по номеру/товару нет.
- UX: в модалке должны быть `Применить`/`Сбросить`, а на экране должен быть явный индикатор, что поиск активен (например, описание фильтра/чип/счётчик активных условий).
- Existing ADRs that apply:
  - `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md` (UI-модалка не хранит сетевую оркестрацию, только состояние и события).
  - `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md` (для серверных лент сортировка/фильтры должны быть валидируемы бэком; принцип переносим на payments в рамках доступных полей API).

## Options

### Option 1 — Полностью локальный multi-field поиск + локальная сортировка (без backend-расширений)

Расширить `PaymentsSearchModal` до структурированной формы:
- `amountFrom/amountTo`
- `dateFrom/dateTo`
- `paymentNumber`
- `productQuery`

Дальше фильтровать `rawItems` локально в `useMemo`, сортировку оставить как сейчас (`new/old/amount-high/amount-low`). `order=asc|desc` использовать только для базового порядка выдачи страниц.

### Option 2 — Гибрид: backend-валидируемая сортировка + локальный расширенный поиск (recommended)

Оставить server-supported `order=asc|desc` как канон "новые/старые" и явно ограничить client sort enum на UI уровне:
- server-validated: `new` -> `desc`, `old` -> `asc`
- local-only: `amount-high`, `amount-low` (с пометкой, что это локальная пересортировка текущего набора)

Поиск сделать расширенным и локальным (4 поля), но:
- хранить критерии объектом `PaymentsSearchCriteria` вместо одной строки;
- применять критерии к `rawItems` после маппинга;
- на экране показывать активные критерии (badge/count/summary);
- `Сбросить` сбрасывает и форму, и applied-критерии.

### Option 3 — Полный server-side поиск и сортировка для payments

Расширить контракт `GET /users/me/balance` (или отдельный endpoint) параметрами `q`, `amountFrom/To`, `dateFrom/To`, `paymentNo`, `product`, `sort`, с OpenAPI enum и 400-ошибками валидации. Клиент отправляет весь набор фильтров на сервер и рендерит уже отфильтрованный список.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Низкая (валидация только клиент) | Средняя (sort часть валидируется сервером) | Высокая (валидация всего на сервере) |
| Go/RN compatibility | Высокая, без backend изменений | Высокая, без breaking backend | Средняя, нужен новый контракт/реализация |
| Performance | Хорошо на малом/среднем объёме | Хорошо; серверный порядок + локальный refine | Лучшее при больших объёмах |
| Maintainability | Средняя (логика в UI растёт) | Высокая (чёткая граница server-sort vs local-search) | Средняя (дороже поддержка API/клиента) |
| Docker/CI impact | Низкий | Низкий | Средний/высокий (контракт, тесты, handoff) |
| Time to implement | Низкий | Низкий/средний | Высокий |

## Recommendation

**Option 2** is recommended.

Rationale: он закрывает текущую задачу без блокировки на backend-изменения, сохраняет быстрый UX, и при этом оставляет сервер источником правды для "новые/старые" через `order=asc|desc`. Это соответствует уже принятому направлению по backend-валидации сортировок, но без преждевременного усложнения API. Локальные режимы `amount-high/amount-low` остаются явно локальными и должны визуально отличаться в UI как "сортировка на клиенте". Расширенный поиск реализуется структурированно, чтобы позже безболезненно мигрировать на server-side фильтры.

If inconclusive: не требуется; для v1 решение достаточно определено.

## Impact on RFC / ADR

- Feeds into RFC: `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md` (добавить mini-section по Payments search/sort UX) или новый узкий RFC для `Payments`.
- Creates/updates ADR: новый ADR не обязателен для v1; при переходе к Option 3 нужен ADR на API-контракт payments-search.
- Contradicts existing ADR: NO.

## References

- `satib/screens/Payments/Payments.connected.tsx`
- `satib/components/Modal/PaymentsSearchModal/PaymentsSearchModal.tsx`
- `satib/api/users/users.types.ts`
- `memory-bank/decisions/adr-20260324-universal-search-modal-architecture.md`
- `memory-bank/decisions/adr-20260410-search-ads-list-query-validation.md`
