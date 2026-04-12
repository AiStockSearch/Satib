# R&D: карта рядом с реквизитами — Yamaps и маркер по адресу

**Date:** 2026-04-12  
**Task:** `requisites-marketing-map-yamaps-address-marker-2026-04-12`  
**Status:** final  
**Triggered by:** /rnd (запрос: подключить yamaps, произвольный адрес маркером; «экран реквизиты»)

## Research Question

Как лучше заменить визуальную заглушку «карты» рядом с маркетинговым блоком реквизитов на реальную карту с маркером по адресу, в рамках текущего стека `satib` (Expo + RN, уже есть `react-native-yamap`)?

## Где в коде сейчас «заглушка»

- Компонент **`MarketingMapBlock`** (`satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`): цветной фон (`marketingMapOverlayTint`) + декоративный пин + **`MapPriceBubbleMarker`** + подпись **`MarketingMapCaption`** — **не** MapKit/YaMap.
- Использование рядом с реквизитами: **`OurCompanyContent`**, **`ContactsContent`**, **`About.screen`** (проп `caption`, опционально `markerLabel`).
- Экран **`RequisitesSettings`** (настройки, форма ИНН/адреса и т.д.) **карты не содержит**; выбор города — **`RequisitesLocationModal`** (список/поиск без карты).

## Constraints (non-negotiable)

- Stack: React Native / Expo, TypeScript; навигация только React Navigation (без Expo Router).
- В репозитории уже принято: **Yandex как основной движок карт**, Google Maps как fallback для интерактивного picker — см. ADR ниже; **`react-native-yamap@^4.8.3`**, postinstall-патчи (`patch-yamap-*`), **`EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY`**, плагин **`withYandexMaps`**.
- Маркетинговый блок живёт **внутри `ScrollView`**: жесты карты vs скролл списка — отдельный UX/техриск (особенно Android).
- Ключи и квоты: геокодирование «строка адреса → координаты» не должно утекать в клиент без осознанного решения (см. варианты ниже).
- Существующие ADR (не противоречим; уточняем scope):
  - `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
  - `memory-bank/decisions/adr-20260324-category-filters-map-provider-yandex-webview.md` (исторический контекст webview как гибридного пути)
- Связанный R&D по совместимости Android release: `memory-bank/creative/rnd-android-release-react-native-yamap-compat-2026-04-10.md` (patch-package / Kotlin).

## Options

### Option 1 — Нативный read-only `YaMap` + маркер по `lat`/`lng` (рекомендуемый целевой путь)

**Описание:** Новый презентационный слой (например `MarketingYandexMapPreview` или режим в `MarketingMapBlock`), который при наличии координат и ключа MapKit рендерит **`react-native-yamap`** с одним **`Marker`**, фиксированным зумом, **`scrollEnabled={false}`** / **`rotateGesturesEnabled={false}`** по продукту, при отсутствии ключа или координат — **текущая заглушка** (как в ADR для picker: не пустой экран).

**Источник координат для «произвольного адреса»:**

1. **Предпочтительно:** бэкенд (Go) или CMS отдаёт в API профиля/«о компании» уже **`latitude`/`longitude`** (+ опционально подпись) — клиент только рисует маркер; геокодирование и ключ Geocoder не в мобильном бинарнике.
2. **Инкремент без бэка:** одноразовый forward-geocode при сборке контента / ручное заполнение константы VM для stage.
3. **Клиентский Yandex Geocoder HTTP:** возможен spike; нужен отдельный ключ/политика и лимиты.

**Implementation sketch:** расширить `OurCompanyViewModel` / аналоги (`mapCaption` уже есть) полями `mapLat?`, `mapLng?`; в connected вызвать **`YaMap.init`** при монтировании (паттерн как в `CategoryFiltersMapPicker.connected.tsx`); в View — условный рендер YaMap vs stub; RNTL — мок **`react-native-yamap`** как в `jest.setup.ts`.

### Option 2 — WebView: встроенная карта Яндекса (HTML/JS API или embed)

**Описание:** Вместо нативного SDK — `WebView` со страницей, которая центрирует карту и ставит метку по координатам или по геокоду в JS.

**Плюсы:** проще отделить жесты от `ScrollView` (частично), одинаковая отрисовка iOS/Android.  
**Минусы:** второй стек обслуживания, CSP/безопасность `WebView`, производительность и размер; дублирует идею из старого R&D (`rnd-category-filters-map-provider-yandex-webview.md`), но для **статичного превью** может быть избыточно, если нативный YaMap уже в приложении.

### Option 3 — Статическая «картинка» (Yandex Static API / аналог)

**Описание:** По координатам запросить URL статической карты с маркером, показать через **`Image`** / **`expo-image`**.

**Плюсы:** нет жестовых конфликтов со `ScrollView`, минимальный нативный surface, предсказуемый вид в маркетинге.  
**Минусы:** не интерактивная карта; отдельный API-ключ/лимиты Static; кэширование и retina.

## Trade-offs

| Criterion | Option 1 (native YaMap preview) | Option 2 (WebView) | Option 3 (Static image) |
|-----------|-----------------------------------|--------------------|-------------------------|
| Security (ключи / геокод) | Лучше с координатами с бэка; иначе риск ключа Geocoder в клиенте | Аналогично | Static API key в клиенте |
| Go/RN compatibility | Высокая: reuse существующего SDK и патчей | Средняя: отдельный контракт URL/HTML | Высокая: только HTTP + Image |
| Performance в ScrollView | Средний риск: nested scroll / hit-testing | Часто проще отключить zoom | Высокий (лёгкий) |
| Maintainability | Высокая: один стек с `CategoryFiltersMapPicker` | Ниже: два мира (RN + web) | Средняя: отдельный контракт изображения |
| Docker/CI impact | Низкий (уже в проекте) | Низкий | Низкий |
| Time to implement | Средний (VM + условный рендер + тесты) | Средний/высокий | Низкий/средний |

## Recommendation

**Option 1 (нативный read-only `YaMap` + маркер)** — рекомендуется как основной путь.

**Rationale:**

1. В проекте уже интегрированы **`react-native-yamap`**, инициализация и **fallback-паттерн** на уровне picker (ADR 20260326); маркетинговое превью должно **переиспользовать** тот же движок, а не вводить третий.
2. Для сценария «произвольный адрес» на практике надёжнее разделить **геокодирование** (один раз на сервере или в контенте) и **отображение** (клиент только `lat`/`lng`). Так снимаются вопросы квот и утечки Geocoder-ключа в приложении.
3. Если координат ещё нет, сохраняем **текущую визуальную заглушку** — без регрессии UX.
4. Option 3 оставить как **технический fallback** при жёстких проблемах со вложенным скроллом после спайка на устройстве (редкий escape hatch).
5. Option 2 имеет смысл только если нативный YaMap внутри маркетингового скролла окажется неприемлем по жестам после измерений — тогда оформить отдельный ADR amendment.

## Impact on RFC / ADR

- **RFC (synced):** `memory-bank/rfc/rfc-marketing-requisites-map-yamaps-2026-04-12.md` (`/sync_rfc` 2026-04-12).
- **Feeds into (дальше):** при появлении полей координат в публичном API — дополнить `memory-bank/features/marketing-requisites-map-yamaps-2026-04-12/contracts.md` или backend-handoff; типы `OurCompany.types.ts`, Contacts/About.
- **Creates/updates ADR:** не обязательно до первого merge, если поведение полностью следует **ADR-20260326** (Yandex + условный fallback); при выборе WebView/Static как основного для маркетинга — **новый ADR** или amendment.
- **Contradicts existing ADR:** **NO** — только расширение зоны применения того же SDK.

## References

- Код заглушки: `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.tsx`
- Потребление: `satib/screens/OurCompany/components/OurCompanyContent.tsx`, `satib/screens/Contacts/components/ContactsContent.tsx`, `satib/screens/About/About.screen.tsx`
- Picker / engine: `satib/screens/CategoryFiltersMapPicker/*`, `CategoryFiltersMapPickerMapCanvas.tsx`
- ADR: `memory-bank/decisions/adr-20260326-category-filters-map-picker-yandex-google-fallback.md`
- Prior R&D: `memory-bank/creative/rnd-category-filters-map-provider-yandex-webview.md`, `memory-bank/creative/rnd-android-release-react-native-yamap-compat-2026-04-10.md`
- Форма реквизитов (без карты): `memory-bank/creative/rnd-requisites-settings-form-architecture.md`
