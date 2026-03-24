# React Cosmos — фикстуры и тесты

## Визуальные варианты (Cosmos UI)

В каждом `*.fixture.tsx` с default-export **объектом** сценариев ориентир: **не меньше 5 ключей** (пять отдельных превью в Cosmos), чтобы в визуальном раннере было удобно сравнивать состояния без запуска приложения.

Примеры групп:

- **Фильтры:** `FilterSelectField`, `NumericRangeInputs`, `ConditionSegmentedControl`, `PriceRangeSlider`, `FilterAccordionBlock`, `ProcessorAccordionBlock`, `PriceFilterBlock`.
- **Объявления / листинг:** `AdvertisementList`, `AdvertisementListingCountsRow`, `ListingActiveActionsRow`, `ListingModerationActionsRow`, `ImageCornerBadge`, `SymbolStatInline`, `RoundedThumbnail`, и т.д.
- **Маркетинг:** `MarketingContactsButton`, `MarketingContactsRow` (по иконкам из `MarketingContactsBlock.assets`).

После добавления новых ключей в фикстуры при необходимости обновите `cosmos.imports.ts` (часто автогенерация через React Cosmos).

## Jest по фикстурам

Агрегированные сценарии: `cosmos-scenarios-*.fixture.test.tsx`.  
Точечные: `screens/CategoryFilters/CategoryFilters.components.fixture.test.tsx`, `components/Modal/modal-fixtures.smoke.test.tsx`.

```bash
pnpm test -- --runTestsByPath \
  cosmos/cosmos-scenarios-filters.fixture.test.tsx \
  cosmos/cosmos-scenarios-advertisement.fixture.test.tsx \
  cosmos/cosmos-scenarios-home-marketing-wrappers.fixture.test.tsx
```
