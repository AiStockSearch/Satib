# R&D: финансовое состояние на мобильном клиенте — ARCHIVE SNAPSHOT

> Копия на дату архива. Канон: `memory-bank/creative/rnd-wallet-context-financial-state-mobile.md`

# R&D: финансовое состояние на мобильном клиенте (кошелёк, продвижения)

## Goal

Выбрать подход к хранению и обновлению **баланса**, **бонусов** и **черновиков сумм** (пополнение / оплата услуг) до появления полноценного wallet API, с минимальным рассинхроном между экранами и модалками.

## Approaches Compared

### Approach 1: React Context (`WalletProvider` + `useWallet`)

- **Description:** Локальный state в провайдере, явные `actions` для доменных операций (top-up, promotion payment).
- **Stack:** React 19, без новых зависимостей.
- **Trade-offs:** быстро для моков и UI-склейки; нужна дисциплина не класть туда server cache; миграция на API — через замену реализации `actions`.

### Approach 2: RTK Query slice `walletApi`

- **Description:** `useGetWalletQuery`, мутации пополнения/покупки пакета, кэш как source of truth.
- **Stack:** Redux Toolkit, уже используется в проекте для server state.
- **Trade-offs:** правильно для продакшена; избыточно, пока нет контрактов и эндпоинтов; черновик суммы ввода всё равно остаётся в компоненте или отдельном UI slice.

### Approach 3: Расширение `DataStore` (core)

- **Description:** Единый persisted store для wallet + promotions flags.
- **Trade-offs:** смешение с unrelated domain (Famous/search); сложнее onboarding для фичи «только UI».

## Comparison

| Criteria           | Context | RTK Query | DataStore |
|--------------------|---------|-----------|-----------|
| Скорость внедрения | Высокая | Средняя   | Средняя   |
| Готовность к API   | Средняя | Высокая   | Средняя   |
| Изоляция домена    | Хорошая | Хорошая   | Риск смешения |
| Тестируемость      | Хорошая | Высокая   | Средняя   |

## Recommendation

Для текущей фазы (моки, склейка модалок, объявления) — **Context с явными `actions`**. При появлении стабильного wallet API — вынести загрузку баланса в **RTK Query**, оставив в Context только UI-draft (сумма пополнения, выбранный метод) или полностью заменить Context тонким хуком поверх кэша.

## References

- ADR: `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
- Код: `satib/core/react/contexts/WalletContext.tsx`
