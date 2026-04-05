# Feature hub — `listing-wizard-address-map-2026-04-05`

**Document links**

| Артефакт | Путь |
|----------|------|
| **RFC (SoT)** | `memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md` |
| **Parent epic** | `memory-bank/rfc/rfc-listing-wizard-2026-04-05.md` |
| **ADR (карты)** | `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md` |
| **R&D (провайдеры карт)** | `memory-bank/creative/rnd-category-filters-map-picker-map-providers.md` |
| **Микротаски (канон)** | `memory-bank/tasks.md` § **Active Tasks** — **LW-ADDR-A1…E3** |
| **Backlog (ссылка + follow-up)** | `memory-bank/tasks.md` § **Backlog** — пункт **`listing-wizard-address-map-2026-04-05`**; Cosmos / production adapter |
| **Код (состояние)** | `satib/features/listing-wizard/model/listingWizardState.ts` — `ListingWizardLocation` |
| **Код (редьюсер)** | `listingWizardActions.ts` / `listingWizardReducer.ts` — `DRAFT_SET_LOCATION` |
| **Код (UI цель)** | `satib/screens/CreateListing/` — шаг `item === 1` вместо `ListingWizardStepPlaceholder` |
| **Реюз карты** | `satib/screens/CategoryFiltersMapPicker/` — `CategoryFiltersMapPickerMapCanvas`, `MapPickerPickPointMarker` |
| **Геолокация** | `satib/utils/requestUserGeolocation.ts` |
| **Backend / contracts** | — (TBD: Open question в RFC §2 — Yandex HTTP vs прокси бэкенда) |
| **Archive** | — (после `/archive`) |
