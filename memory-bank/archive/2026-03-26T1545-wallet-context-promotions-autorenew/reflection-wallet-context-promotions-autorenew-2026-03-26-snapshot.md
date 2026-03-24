# Reflection — wallet-context-promotions-autorenew (2026-03-26) — ARCHIVE SNAPSHOT

> Копия на дату архива. Канон: `memory-bank/reflection/reflection-wallet-context-promotions-autorenew-2026-03-26.md`

# Reflection — wallet-context-promotions-autorenew (2026-03-26)

## Summary

Зафиксирована реализация единого источника финансового UI-состояния через `WalletContext` (`satib/core/react/contexts/WalletContext.tsx`), синхронизация с экраном `MyWallet`, профилем и модалкой способов оплаты; на экране «Мои объявления» добавлены выбор типа продвижения с разными суммами, оплата через `PaymentMethodModal`, модалки успеха/ошибки для автопродления и переключатель «включить / отключить автопродление». Часть логики остаётся моковой до появления API.

## What Went Well

- Повторное использование существующих модалок (`PaymentMethodModal`, `StatusModal`, `ActionModal`, `ActivePromotionsModal`) без дублирования новых bottom-sheet с нуля.
- Разделение сценариев **пополнение** (`applyTopUpPayment`) и **оплата продвижения** (`applyPromotionPayment`) в контексте снижает путаницу «onPay всегда списывает кошелёк».
- `useAdvertisementActions` остаётся точкой сборки модалок и переходов, что упрощает дальнейшую подмену моков на API.

## Challenges

- Состояние автопродления сейчас **локально в хуке** списка объявлений, а не привязано к `listingId` и не персистится — при перезапуске приложения флаг сбрасывается.
- Симуляция «успех по балансу» для автопродления не заменяет контракт бэкенда (идемпотентность, частичные списания, возвраты).
- Двойной источник правды возможен между строкой «Автопродление» в `ActivePromotionsModal` (статический текст) и флагом `isAutoRenewEnabled` в меню действий.

## Lessons Learned

- Финансовые side-effects лучше держать в **одном явном слое** (контекст или сервис + контекст-обёртка), а UI только вызывает `actions.*` с понятным payload.
- Для модалок с итоговым сообщением полезно хранить **последнее действие** (`enable` / `disable`), чтобы один и тот же `StatusModal` показывал корректный текст.

## Process Improvements

- После внедрения flow с кошельком и объявлениями — добавить **узкий набор RNTL-тестов** на хук `useAdvertisementActions` (автопродление, выбор promotion → сумма).
- При появлении API — вынести цены продвижений и флаги автопродления в **контракт** (backend-handoff / OpenAPI фрагмент в `memory-bank/decisions` или отдельный RFC).

## Technical Improvements

- `WalletProvider` в `AppWrapper` обеспечивает доступность `useWallet` во всём деревье подписанного приложения.
- `PromotionItem` расширен опциональным `amountText`; список активных продвижений поддерживает `onSelectItem` для выбора типа перед оплатой.

## Business Insight / New Units

- Пользователь может пройти цепочку: **просмотр объявлений → действия → продвижение / автопродление → обратная связь модалкой**, с согласованным отображением баланса в профиле и в оплате.
- Открывает путь к метрикам: `autorenew_enable_attempt/success/fail`, `promotion_checkout_open`, `promotion_pay_method`.

## New Ideas & Opportunities

- Per-listing хранилище: `Record<listingId, { autoRenew, activePackages }>` в контексте или в RTK Query после API.
- Единый экран «Пакеты продвижения» с корзиной вместо point-выбора только из модалки списка.
- Блокировка submit в `PaymentMethodModal`, если выбран `wallet` и недостаточно средств (с CTA «Пополнить»).

## Risks & Vulnerabilities

- **Расхождение с сервером**: локальное изменение баланса/флагов без подтверждения API ведёт к ложному UX; mitigated позже polling/webhook (уже частично в backlog для top-up).
- **Тестовый мультипликатор бонусов** в контексте может не совпасть с бизнес-правилами продакшена.
- **Отсутствие отката** при «отключить автопродление» на стороне кошелька (сейчас только UI-state; возврат средств не моделируется).

## Next Steps

- Закрепить API для автопродления и продвижений; заменить моки в `useAdvertisementActions`.
- Добавить RNTL на автопродление и выбор promotion.
- **Выполнено:** `/archive` — `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/`
