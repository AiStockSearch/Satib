# RFC: Marketing map — read-only Yamaps + маркер по координатам

**Task ID:** `marketing-requisites-map-yamaps-2026-04-12`  
**Status:** approved (канон для `/build` MRM-1…MRM-8)  
**Last updated:** 2026-04-12 (`/sync_rfc`)

**Document links:**
- **task_id:** `marketing-requisites-map-yamaps-2026-04-12`
- **RFC file:** `memory-bank/rfc/rfc-marketing-requisites-map-yamaps-2026-04-12.md` (this file)
- **Related ADR:** `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md` (reuse `react-native-yamap`, ключ MapKit, паттерн `YaMap.init`)
- **R&D:** `memory-bank/creative/rnd-requisites-marketing-map-yamaps-address-marker-2026-04-12.md`
- **Backend / contracts:** v1 — координаты опционально в клиентском VM (демо или ручная сборка); при появлении API — дополнить `memory-bank/features/marketing-requisites-map-yamaps-2026-04-12/contracts.md` или backend-handoff
- **Feature hub:** `memory-bank/features/marketing-requisites-map-yamaps-2026-04-12/README.md`
- **Product brief:** —
- **Impact map:** —
- **Test matrix:** § Test plan ниже
- **Runbook:** —
- **Engineering changelog:** `memory-bank/decisionLog.md` (запись `/sync_rfc` 2026-04-12)
- **PR / commits:** —
- **Archive (when done):** —

---

## Problem / Goal

Блок **`MarketingMapBlock`** сейчас визуальная заглушка (тинт + декоративный пин + [`MapPriceBubbleMarker`](../../satib/components/Molecules/MapPriceBubbleMarker/MapPriceBubbleMarker.tsx)). Нужно при наличии **валидных координат** и **настроенного MapKit-ключа** показывать **реальную read-only карту Яндекса** с **одним маркером**; иначе — **без регрессии** оставить текущий UI.

Потребители: [`OurCompanyContent`](../../satib/screens/OurCompany/components/OurCompanyContent.tsx), [`ContactsContent`](../../satib/screens/Contacts/components/ContactsContent.tsx), [`About.screen`](../../satib/screens/About/About.screen.tsx).

---

## Non-goals (v1)

- Интерактивный выбор точки, кластеры, Google-fallback **внутри** маркетингового блока.
- Forward-geocode произвольной строки адреса на клиенте без отдельного ADR и ключа Geocoder.
- Изменения [`RequisitesSettings`](../../satib/screens/RequisitesSettings/) и [`RequisitesLocationModal`](../../satib/components/Modal/RequisitesLocationModal/).

---

## User flow

```mermaid
flowchart LR
  A[Открыт экран OurCompany / Contacts / About] --> B{useYandexMap и lat/lng finite?}
  B -->|Да| C[Read-only YaMap + Marker]
  B -->|Нет| D[Текущая заглушка MarketingMapBlock]
  C --> E[Подпись MarketingMapCaption]
  D --> E
```

---

## Integration points

| Слой | Детали |
|------|--------|
| **Ключ MapKit** | `EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY`; инициализация `void YaMap.init(trimmed)` в connected экранов (как [`CategoryFiltersMapPicker.connected`](../../satib/screens/CategoryFiltersMapPicker/CategoryFiltersMapPicker.connected.tsx), [`MapsSelectWizard/screen`](../../satib/screens/CreateListing/components/MapsSelectWizard/screen.tsx)). |
| **Условие «рисуем Yamap»** | `resolveUseYandexMap({ source: 'yandex', yandexApiKeyTrimmed })` или `hasYandexMapKitConfigured()` — не дублировать ad-hoc проверки строки. |
| **Пропсы органа** | Расширить [`MarketingMapBlockProps`](../../satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx): `latitude?`, `longitude?`, `useYandexMap` (с connected). Рендер карты **только** при `useYandexMap && Number.isFinite(lat) && Number.isFinite(lng)`. |
| **VM** | `OurCompanyViewModel`, `ContactsViewModel`, `AboutViewModel.map` — опциональные `mapLatitude?`, `mapLongitude?` (источник: демо-константы до API). |
| **ScrollView** | Родительский вертикальный скролл; read-only жесты на карте; при QA Android — `nestedScrollEnabled` / spike по R&D Option 3 (static map). |

---

## Error model

- Нет ключа / неинициализирован SDK → **ветка заглушки** (не пустой блок, не crash).
- Некорректные координаты (NaN, отсутствие) → **ветка заглушки**.

---

## Logging / observability

- v1: без обязательных новых event-id; при отладке — существующие паттерны проекта (без утечки ключа).

---

## Test plan

| Сценарий | Ожидание |
|----------|----------|
| Нет ключа | Заглушка, тесты зелёные |
| Ключ есть, нет lat/lng | Заглушка |
| Ключ + finite lat/lng | Ветка с моком `react-native-yamap` — маркер/контейнер по `testID` |
| Регрессия подписи | `MarketingMapCaption` + существующие тексты |
| Полный gate | `pnpm --dir satib test` |

---

## Open questions

1. Оставлять ли **`MapPriceBubbleMarker`** поверх реальной карты (визуальная перегрузка) или скрывать на ветке Yamap — решение на MRM-2.
2. Когда появится бэкенд: единый endpoint «о компании» с `mapLatitude`/`mapLongitude` — вынести контракт в `contracts.md`.

---

## Sync patch (`/sync_rfc` 2026-04-12)

Зеркало очереди из **`memory-bank/tasks.md`** § *План — Marketing requisites map*:

| ID | Описание |
|----|----------|
| MRM-1 | Контракт пропсов `MarketingMapBlock` |
| MRM-2 | Read-only `YaMap` + `Marker` |
| MRM-3 | `YaMap.init` в OurCompany / Contacts / About connected |
| MRM-4 | VM: `mapLatitude?` / `mapLongitude?` |
| MRM-5 | Проводка из контентов в `MarketingMapBlock` |
| MRM-6 | RNTL `MarketingMapBlock.test` |
| MRM-7 | Cosmos при необходимости |
| MRM-8 | Verify + ручной smoke скролла |

**Следующий шаг:** последовательный **`/build`** по MRM-1 → MRM-8.
