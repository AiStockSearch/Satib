# R&D: молекула промо-бейджа листинга (Топ / Срочно / бизнес / обложка)

**Date:** 2026-04-13  
**Task:** `home-listing-promo-pill-badge-molecule-2026-04-13`  
**Status:** final  
**Triggered by:** /rnd (запрос на вынос pill-badge в `satib/components/Molecules`)

## Research Question

Как лучше вынести pill-бейдж с иконкой+текстом (промо на карточке объявления) в переиспользуемую молекулу при вариантах **Топ** (иконка короны), **Срочно** (молния), **бизнес** (отдельный сценарий), и размещении **на обложке** — без нарушения границ i18n, Crystal/Restyle и существующих мапперов ленты?

## Constraints (non-negotiable)

- **Stack:** React Native (Expo) + TypeScript; навигация только React Navigation (не Expo Router).
- **Стили:** `StyleSheet.create`; семантические цвета через `AppRestyleTheme` / `useTheme` (Crystal), не дублировать сырые Polaris-ключи в экранах (см. `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`).
- **i18n:** пользовательские строки (`Топ`, `Срочно`, `Для бизнеса`) готовятся **выше** презентации (mapper / `useHomeCustomText` / connected), молекула получает **готовый** `label: string` (как сейчас в комментарии к `deriveHomeOfferCardGridPromotionVm`).
- **Колокация:** молекула в `satib/components/Molecules/<Name>/` — `*.tsx`, `*.styles.ts`, `*.types.ts`, `index.ts`, при необходимости `*.fixture.tsx` / `*.test.tsx` (Cosmos default export object).
- **As-is код (инвентарь):**
  - Сетка: `HomeOfferCardGrid` — pill `badgePill` + `Typography` + **один** `SvgXml` из `buildBadgeIconXml` (молния) для **всех** бейджей с `showBadge` (`satib/components/Molecules/HomeOfferCard/HomeOfferCardGrid.tsx`).
  - Тон и фон: `deriveHomeOfferCardGridPromotionVm` — `isUrgent` / `isTop` → `badgeBgColor`, `badgeTextColor` (`homeOfferCardGridPresentation.ts`).
  - Маппер ленты: `mapAdToHomeItem` (Home + HomeSubcategories) — `badge` только `urgent` **или** `top`, **без** отдельного кода «бизнес» в `badge` (`homeAdsMapper.ts` / `screens/Home/domain/homeAdsMapper.ts`).
  - **Featured / бизнес:** отдельный UI — `HomeOfferCardFeatured` — чип без иконки-молнии, `chipLabel` снаружи (`HomeOfferCardFeatured.tsx`); плейсхолдер «Для бизнеса» — `useHomeCustomText` / `Home.connected` / `HomeFeaturedHorizontal`.
  - **«На обложке» (другой контекст):** `ImageCornerBadge` — абсолютное позиционирование, квадратный радиус, произвольный `color` + `label` (`ImageCornerBadge.tsx`) — паттерн ближе к объявлениям / корзине, не к grid pill.

## Options

### Option 1 — «Толстая» молекула с enum `variant`

Описание: один компонент `ListingPromoPill` (название условное) с пропом `variant: 'urgent' | 'top' | 'business' | 'default'`, внутри — маппинг на цвета темы + выбор встроенного SVG (молния / корона) + единые отступы/радиус.

Скетч: `ListingPromoPill({ variant, label, testID, layout?: 'grid' | 'cover' })` → `useMemo(StyleSheet.create)` от `theme.colors` + switch по `variant` для `iconXml` и семантических цветов.

Плюсы: простой импорт для потребителей. Минусы: молекула знает про **продуктовые** варианты и дублирует правила, которые уже частично есть в `deriveHomeOfferCardGridPromotionVm`; усложняется, если бэкенд добавит новые `promotionCodes`.

### Option 2 — Презентационная молекула + VM с полями `visualKind` + готовый `label` (рекомендуется)

Описание: вынести **только UI-оболочку** (row: иконка + текст, pill, border hairline, absolute positioning опционально через `style`/`containerStyle` или prop `placement`). Цвета и тип иконки приходят из **уже вычисленной** view-model (расширить `HomeOfferCardGridPromotionVm` или ввести узкий тип `ListingPromoPillVm`: `{ label, iconKind: 'lightning' | 'crown' | 'none', backgroundColor, textColor, borderColor }`).

Скетч:

- Domain/presentation: `deriveHomeOfferCardGridPromotionVm` (или thin mapper рядом) выставляет `iconKind`: urgent → lightning, top → crown, иначе `none` (или кастомная иконка позже).
- UI: `ListingPromoPill` в `Molecules/ListingPromoPill/` — принимает VM + `testID` + опционально `sizeTokenPreset: 'grid' | 'cover'` (размер шрифта/иконки, тень для cover).
- **Бизнес:** для grid-карточек, если позже появится `promotionCodes` / `badge` для бизнеса, VM задаёт те же поля без нового «жирного» enum внутри молекулы.
- **Обложка:** либо второй preset стилей (`cover`: чуть крупнее, `shadowOpacity`/обводка для читаемости на фото), либо обёртка `ListingPromoPillOverlay` с тем же ядром — решение на этапе `/build` по макету.

Плюсы: молекула остаётся «тупой»; правила приоритета промо остаются в одном месте (рядом с `promotionCodes`); проще тестировать (передали VM → снимок). Минусы: чуть больше boilerplate у вызова (нужно собрать VM).

### Option 3 — Только вынести SVG + стили, разметка остаётся в карточке

Описание: файлы `badgeIconUrgent.xml.ts`, `badgeIconTop.xml.ts` + shared `badgePillStyles`; `HomeOfferCardGrid` по-прежнему собирает layout.

Плюсы: минимальный diff. Минусы: дублирование при появлении второго потребителя (например, горизонтальная карточка, превью в другом экране); не закрывает явно сценарий «на обложке» и бизнес-чип.

## Trade-offs

| Criterion | Option 1 | Option 2 | Option 3 |
|-----------|----------|----------|----------|
| Security | Н/Д | Н/Д | Н/Д |
| Go/RN compatibility | Н/Д | Н/Д | Н/Д |
| Performance | Один memo на молекулу | Один memo; VM дешёвая | Без изменений |
| Maintainability | Риск дублирования с маппером | Единый SoT для цветов/иконки в VM | Остаётся размазано по карточке |
| Docker/CI impact | Н/Д | Н/Д | Н/Д |
| Time to implement | Средне | Средне + явное расширение VM | Низко |
| Соответствие playbook (presentation vs domain) | Слабее | Сильнее | Слабее |

## Recommendation

**Option 2** is recommended.

**Rationale:** В репозитории уже зафиксирована граница «текст бейджа и семантика промо — upstream, не в атомарной разметке» (`deriveHomeOfferCardGridPromotionVm` + `mapAdToHomeItem`). Молекула должна отражать **состояние отображения**, а не дублировать бизнес-правила по `URGENT`/`TOP`. Отдельно: продукт требует **разные иконки** для Топ (корона) и Срочно (молния); as-is в `HomeOfferCardGrid` всегда рендерится молния — при `/build` нужно связать `iconKind` с `isUrgent`/`isTop`. Сценарий **«Для бизнеса»** в featured сейчас — **другой визуал** (чип на `AppImageBackground`); разумно **не форсить** его в тот же pill без дизайн-спеки: либо второй вариант пресета в той же папке (`ListingPromoChip` / `variant='featured'`), либо оставить `HomeOfferCardFeatured` но вынести общие токены типографики из `HomeOfferCardFeatured.styles.ts`. **`ImageCornerBadge`** не сливать с промо-pill без отдельного ADR: разные UX (квадратный угол vs pill) и разные потребители.

**Spike (опционально):** если дизайн «на обложке» = только увеличенный контраст + тень, достаточно `sizeTokenPreset='cover'`; если нужен blur/glass — отдельный R&D по производительности `expo-blur` на списках.

## Impact on RFC / ADR

- **Feeds into RFC:** при появлении отдельного RFC по карточке листинга / маркетинговым бейджам — секция **UI components** + матрица `promotionCodes` → UI.
- **Creates/updates ADR:** не требуется для Level 1 R&D; при унификации с `ImageCornerBadge` — новый ADR «единый семейство бейджей изображения».
- **Contradicts existing ADR:** **NO** — соответствует Crystal (токены из темы) и существующему разделению copy в mapper.

## References

- `satib/components/Molecules/HomeOfferCard/HomeOfferCardGrid.tsx`
- `satib/components/Molecules/HomeOfferCard/homeOfferCardGridPresentation.ts`
- `satib/components/Molecules/HomeOfferCard/buildBadgeIconXml.tsx`
- `satib/screens/HomeSubcategories/domain/homeAdsMapper.ts`
- `satib/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.tsx`
- `satib/components/Molecules/ImageCornerBadge/ImageCornerBadge.tsx`
- `satib/screens/Home/hooks/useHomeCustomText.ts` — `urgentBadge`, `highlightedBadge`, `badgeLabel`
- `memory-bank/decisions/adr-20260326-restyle-polaris-default.md`
