# TASK ARCHIVE: wallet-context-promotions-autorenew

## METADATA

- **Task ID:** `wallet-context-promotions-autorenew`
- **Date archived:** 2026-03-26
- **Complexity:** L2–L3
- **Archive path:** `memory-bank/archive/2026-03-26T1545-wallet-context-promotions-autorenew/`
- **Reflection:** завершена (`reflection-wallet-context-promotions-autorenew-2026-03-26.md`); исходник остаётся в `memory-bank/reflection/`

## SUMMARY

Единый **WalletContext** для баланса/бонусов и черновика пополнения; разделение **`applyTopUpPayment`** и **`applyPromotionPayment`**; синхронизация **MyWallet**, **Profile**, **PaymentMethodModal**; на экране **«Мои объявления»** — выбор типа продвижения (разные суммы), оплата через модалку, **автопродление** с модалками успеха/ошибки и переключение **включить / отключить**. Реализация частично моковая до API.

## REQUIREMENTS (выполнено в рамках эпика)

- Согласованное отображение сумм и бонусов между экранами и модалками.
- Семантика оплаты: внешний провайдер ≠ обязательное списание локального кошелька в клиентской модели.
- UX продвижений и автопродления с обратной связью через существующие модалки.

## IMPLEMENTATION (ключевые пути)

| Область | Файлы |
|--------|--------|
| Контекст | `satib/core/react/contexts/WalletContext.tsx`, `satib/wrapper/AppWrapper.tsx` |
| Кошелёк | `satib/screens/MyWallet/*` (включая browser-return / top-up flow при наличии) |
| Профиль | `satib/screens/Profile/Profile.connected.tsx` |
| Оплата | `satib/components/Modal/PaymentMethodModal/PaymentMethodModal.connected.tsx` |
| Объявления | `satib/screens/advertisement-screen/hooks/useAdvertisementActions.ts`, `Advertisement.connected.tsx`, `Advertisement.screen.tsx`, `types/advertisementScreen.types.ts` |
| Активные продвижения | `satib/components/Modal/ActivePromotionsModal/*` (`amountText`, `onSelectItem`) |

## TESTING

- Точечная валидация: `ReadLints` по изменённым файлам в сессии; полный `pnpm test` по репозиторию не перезапускался в рамках архива.
- Рекомендация из reflection: RNTL для `useAdvertisementActions` (backlog).

## LESSONS & RISKS

- Локальный флаг автопродления не привязан к `listingId` и не персистится — перенос на API обязателен для продакшена.
- Риск расхождения UI `ActivePromotionsModal` и меню действий до синхронизации статусов (задокументировано в reflection / backlog).

## REFERENCES (оригиналы в Memory Bank)

- Reflection: `memory-bank/reflection/reflection-wallet-context-promotions-autorenew-2026-03-26.md`
- ADR: `memory-bank/decisions/adr-20260326-wallet-context-promotions-flow.md`
- R&D: `memory-bank/creative/rnd-wallet-context-financial-state-mobile.md`
- Cursor proposal: `memory-bank/reflection/cursor-update-proposal-wallet-context-promotions-2026-03-26.md`
- Связанный ADR (top-up return): `memory-bank/decisions/adr-20260325-mywallet-topup-browser-return-flow.md`

## SNAPSHOTS (копии на дату архива)

См. файлы `*-snapshot.md` в этой папке.
