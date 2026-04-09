# R&D: МОТО / “4334” — на карточке нет цены и описания

**Date:** 2026-04-09  
**Task:** `moto-4334-missing-price-and-description-2026-04-09`  
**Status:** final  
**Triggered by:** `/rnd`

## Research Question
Почему в ленте/гриде (пример: категория “МОТО”) часть карточек выглядит “сломанной”: нет цены и/или нет информативного второго ряда (описание/локация), а в заголовке может оказаться число вроде “4334”?

## Constraints (non-negotiable)
- В Home/HomeSubcategories карточка строится из `AdListItemDto` → `HomeSectionItem` (см. `mapAdToHomeItem`).
- На гриде цена рисуется через `HomeOfferPricePill`, который **не рендерится**, если строка пустая.
- `AdListItemDto.price` и location-поля (`address*`, `city_name`, …) **опциональны** по контракту.
- Нельзя “врать” пользователю: при отсутствии данных лучше **скрыть** строку, чем показывать случайный `—`.

## Findings (as-is behavior)

### 1) “Нет цены” — это ожидаемо при `price` отсутствует
- В `mapAdToHomeItem` при `priceKind === 'fixed'` используется `formatPriceCompactAmount(ad.price)`.
- `formatPriceCompactAmount(undefined)` возвращает `''`.
- `HomeOfferPricePill` при пустой строке возвращает `null` → цена “пропадает”.

Это соответствует ранее принятой политике: **в лентах/гридах скрывать цену**, если данных нет (см. R&D `rnd-ads-missing-price-and-flags-2026-04-09.md`).

### 2) “Нет описания” — потому что мы вообще не используем `AdListItemDto.description` как subtitle
- В `mapAdToHomeItem` `subtitle` берётся только из локации: `resolveAdSubtitle(ad)`.
- `resolveAdSubtitle` возвращает первую непустую строку из:
  `addressRaw | address | city_name | region_name | region | ''`.
- Поле `AdListItemDto.description` не участвует в subtitle, поэтому карточка может быть “пустой” по второй строке, если локации нет.

### 3) “4334” как заголовок — это не UI баг, а входные данные
- `title` берётся как `ad.title?.trim() || copy.fallbackTitle`.
- Если backend прислал `title="4334"` (или похожее), UI честно покажет его.
- Если `title` отсутствует — покажем `copy.fallbackTitle` (“Объявление”).

## Options

### Option 1 — Оставить as-is (цена/локация опциональны, description не показываем)
**Плюсы**
- Нулевой риск регрессий.
- Соответствует “hide on empty” политике для цены.

**Минусы**
- В категориях с неполными данными карточки выглядят “пустыми”, пользователи считают это багом.

### Option 2 — Client v1: использовать `description` как fallback для `subtitle` (recommended)
**Sketch**
- В `resolveAdSubtitle(ad)` после локации добавить fallback:
  - `safeText(ad.description)` (одной строкой; UI уже ограничивает `numberOfLines={1}`).
- Опционально: если и локации, и description нет — вернуть `''` как сейчас (без “—”).

**Плюсы**
- Карточка остаётся информативной даже без локации.
- Не ломает дизайн: subtitle и так 1 строка.
- Не требует новых backend контрактов.

**Минусы**
- Description может быть длинным/“мусорным”; но `numberOfLines=1` + trimming снижает риск.

### Option 3 — Backend v2: гарантировать качество карточки (title/price/location) на уровне API
**Sketch**
- На backend: гарантировать, что в list/search endpoints:
  - `title` всегда meaningful (не id),
  - `price`/flags согласованы (или `priceKind`),
  - `location` или краткий `subtitle` формируется сервером (например `locationText`).

**Плюсы**
- Single source of truth + одинаковое качество во всех клиентах.

**Минусы**
- Требует работы бэка и чёткого контракта.

## Trade-offs

| Criterion | Option 1 (as-is) | Option 2 (client fallback) | Option 3 (backend contract) |
|---|---:|---:|---:|
| UX качество | low | **high** | **high** |
| Риск регрессий | low | medium | medium |
| Время внедрения | low | **low** | high |
| Детерминизм | high | high | high |

## Recommendation
**Option 2** как быстрый v1: добавить `description` в fallback subtitle после локации.

Параллельно завести follow-up (Option 3) как улучшение backend-контракта качества карточек.

## Concrete next steps (to /plan → /build)
- `satib/screens/HomeSubcategories/domain/homeAdsMapper.ts`
  - `resolveAdSubtitle`: добавить `safeText(ad.description)` в конец цепочки fallback (после location-ish полей).
- Tests:
  - unit-тест на `resolveAdSubtitle`: если нет address/city/region, но есть `description` → subtitle = trimmed description
  - (опционально) RNTL smoke карточки: subtitle показывается, если в item.subtitle есть текст

## References
- `satib/screens/HomeSubcategories/domain/homeAdsMapper.ts` (`resolveAdSubtitle`, `mapAdToHomeItem`)
- `satib/utils/formatPrice.ts` (`formatPriceCompactAmount` возвращает `''` на undefined)
- `satib/components/Molecules/HomeOfferCard/HomeOfferPricePill.tsx` (hide on empty text)
- `satib/api/ads/ads.types.ts` (`AdListItemDto.description?`, `price?`, location fields)

