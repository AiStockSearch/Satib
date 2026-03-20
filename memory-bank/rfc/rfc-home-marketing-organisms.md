# RFC: Home Marketing Organisms

**Task ID**: `home-marketing-organisms`  
**Phase**: RESULT (synced)  
**Last updated**: 2026-03-20

---

## Problem / Goal

В `satib/screens/Home` маркетинговые блоки были локальными (`Home*Block`) и не переиспользовались.
Цель — вынести reusable UI в глобальные организмы, чтобы:

- использовать их в других экранах и фичах;
- зафиксировать единый контракт props;
- добавить изоляционное тестовое покрытие (fixture + RNTL).

## Scope

Вынесены компоненты в `satib/components/Organisms/Marketing/`:

- `MarketingAboutBlock`
- `MarketingValuesBlock`
- `MarketingFeaturesBlock`
- `MarketingDownloadBlock`
- `MarketingMapBlock`

Для каждого добавлены:

- `index.ts` (public API),
- `*.fixture.tsx` (Cosmos states),
- `*.test.tsx` (Jest + React Native Testing Library).
- Дополнительно для миграции legal/cta и экранной композиции добавлены:
  - `satib/components/Organisms/LegalFooter/*`
  - `satib/components/Molecules/PrimaryCtaButton/*`
  - component-level tests для `NotFoundContent`, `HowToOrderContent`, `Home.connected`, `Favorites` subcomponents

### Дополнение: миграция блоков `HomeContent` в global Home* components
Для полной изоляции composition-уровня `satib/screens/Home` композиционные блоки, ранее локальные (`Home*Block`), были вынесены в глобальные компоненты:
- `satib/components/Organisms/`
  - `HomeSearchFakeHeader`
  - `HomeSubcategoriesHorizontalGridCarousel`
  - `HomeFeaturedHorizontal`
  - `HomeRecommendationsGrid`
  - `HomeAccordionBlock`
- `satib/components/Molecules/`
  - карточки `HomeOfferCard` и `HomeAccordionCard`

В результате `satib/screens/Home/Home.screen.tsx` использует только глобальные импорты и не содержит локальных блоков композиции.

## Integration Notes

- В `HomeContent` по плану миграции должны использоваться глобальные `Marketing*` импорты.
- Для уровня композиции добавлены:
  - `satib/screens/Home/Home.integration.fixture.tsx` (Cosmos)
  - `satib/screens/Home/Home.screen.test.tsx` (RNTL: сборка секций)
  - `satib/screens/Home/Home.connected.test.tsx` (RNTL: navigation handlers)
- После доп. рефакторинга ассетов:
  - в `satib/components/Organisms/Marketing/*` inline `svg/image` каталоги вынесены в отдельные `*.assets.ts` рядом с компонентами:
    - `MarketingAboutBlock.assets.ts`
    - `MarketingFeaturesBlock.assets.ts`
    - `MarketingDownloadBlock.assets.ts`
    - `MarketingValuesBlock.assets.ts`
    - `MarketingContactsBlock.assets.ts`
  - это фиксирует паттерн «view-компонент отдельно, каталог ассетов отдельно».

## Test Coverage

Покрыто:

- render-кейсы для `Marketing*`;
- interaction-кейсы для CTA и store-кнопок;
- edge `items.length > 3` для values/features;
- empty-list кейсы для values/features;
- RNTL smoke для `Home` композиции (основные блоки/sectionlist).
- `MarketingContactsBlock`: fixture + test (`0/1/5` items, CTA/row handlers).
- `LegalFooter` и `PrimaryCtaButton`: fixture + component tests.
- Рядом с миграцией: `NotFoundContent`, `HowToOrderContent`, `Home.screen/Home.connected`, `Favorites` component tests.

Дополнительно (technical):
- `HomeOfferCard` доведён до переиспользуемого composition-contract через разбиение на `HomeOfferCardGrid` и `HomeOfferCardFeatured` + тонкий роутер `HomeOfferCard`.
- В рамках подготовки к стабильным Cosmos/Jest: `HomeOfferCardFeatured` переведён с inline styles на `StyleSheet.create` (разметка/значения не менялись).

Проверка:

- `pnpm test Home.screen.test.tsx Home.connected.test.tsx`
- `pnpm test MarketingContactsBlock.test.tsx LegalFooter.test.tsx PrimaryCtaButton.test.tsx NotFoundContent.test.tsx HowToOrderContent.test.tsx Home.connected.test.tsx WrapperFlatList.test.tsx SavedSearchCard.test.tsx FavoritesContent.test.tsx`
- результат: `9 passed, 16 tests` (для нового набора).
- Статическая проверка после выноса ассетов:
  - lint по `satib/components/Organisms/Marketing` проходит.
  - в `satib/components/Organisms/*.tsx` не осталось inline `require(...image)`/inline `<svg...>` каталогов.

## Open Items

- Добавить `.maestro/home_content_primary_flow.yaml` (e2e happy-path).
- Добавить `flow-check` документ для Home marketing flow.

