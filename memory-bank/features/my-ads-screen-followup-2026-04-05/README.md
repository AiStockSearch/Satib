# Feature hub: «Мои объявления» — follow-up

**task_id:** `my-ads-screen-followup-2026-04-05`

Индекс ссылок для эпика после базовой интеграции ads-service (см. архив `my-ads-ads-service-full-actions`). Здесь только навигация; полное ТЗ — в RFC.

| Doc | Path |
|-----|------|
| RFC (this epic) | `memory-bank/rfc/rfc-my-ads-screen-followup-2026-04-05.md` (§ **Open questions** — Q1–Q11, трассировка на `contracts.md`) |
| Precursor RFC | `memory-bank/rfc/rfc-my-ads-ads-service-full-actions-2026-03-27.md` |
| ADR (кэш / статусы) | `memory-bank/decisions/adr-20260327-my-ads-runtime-cache-overlay-and-status-mapping.md` |
| R&D | `memory-bank/creative/rnd-my-ads-runtime-cache-and-status-mapping.md` |
| Contracts (заполнять) | `memory-bank/features/my-ads-screen-followup-2026-04-05/contracts.md` |
| Microtasks | `memory-bank/tasks.md` § **Active Tasks** → пункт `my-ads-screen-followup-2026-04-05` |
| Reflection | `memory-bank/reflection/reflection-my-ads-screen-followup-2026-04-05.md` *(после `/reflect`)* |
| Archive | `memory-bank/archive/…-my-ads-screen-followup-2026-04-05/` *(после `/archive`)* |

## Code hotspots

- Экран: `satib/screens/advertisement-screen/` (`*.connected.tsx`, `hooks/useAdvertisementScreenViewModel.ts`, `hooks/useAdvertisementMyAdsPagination.ts`, `hooks/useAdvertisementActions.ts`, `hooks/useMyAdsRemoteInvalidateSubscription.ts`, `hooks/myAds/*`)
- API: `satib/api/ads/*`
- Пуш и шина: `satib/core/push/PushRouter.ts`, `satib/core/events/events.types.ts`
