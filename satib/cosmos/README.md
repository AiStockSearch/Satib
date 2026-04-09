# React Cosmos — фикстуры и тесты

## Визуальные варианты (Cosmos UI)

В каждом `*.fixture.tsx` с default-export **объектом** сценариев ориентир: **не меньше 5 ключей** (пять отдельных превью в Cosmos), чтобы в визуальном раннере было удобно сравнивать состояния без запуска приложения.

Примеры групп:

- **Фильтры:** `FilterSelectField`, `NumericRangeInputs`, `ConditionSegmentedControl`, `PriceRangeSlider`, `FilterAccordionBlock`, `ProcessorAccordionBlock`, `PriceFilterBlock`.
- **Объявления / листинг:** `AdvertisementList`, `AdvertisementListingCountsRow`, `ListingActiveActionsRow`, `ListingModerationActionsRow`, `ImageCornerBadge`, `SymbolStatInline`, `RoundedThumbnail`, и т.д.
- **Маркетинг:** `MarketingContactsButton`, `MarketingContactsRow` (по иконкам из `MarketingContactsBlock.assets`).

После добавления новых ключей в фикстуры при необходимости обновите `cosmos.imports.ts` (часто автогенерация через React Cosmos).

### Ошибка `Unable to resolve module ./screens/Home copy/...`

Файл `cosmos.imports.ts` **генерируется** React Cosmos (см. `cosmos.config.json`, в `.gitignore`). Если когда‑то лежала папка вроде `screens/Home copy` с фикстурами, а потом её удалили, в локальном `cosmos.imports.ts` могли остаться старые `import` на этот путь.

**Что сделать:** удалить `satib/cosmos.imports.ts`, запустить `pnpm cosmos` (или `pnpm ios:cosmos` / `pnpm start:cosmos`) — файл пересоздастся. Либо вручную заменить пути `./screens/Home copy/` на актуальные (`./screens/Home/` и при необходимости `./screens/HomeSubcategories/`) и синхронно поправить блок `moduleWrappers` внизу файла.

Обычный запуск приложения (`pnpm ios`) **не** должен тянуть Cosmos: в `App.tsx` используется `EXPO_PUBLIC_COSMOS === '1'` (как в скриптах `*:cosmos`).

## Jest по фикстурам

Агрегированные сценарии: `cosmos-scenarios-*.fixture.test.tsx`.  
Точечные: `screens/CategoryFilters/CategoryFilters.components.fixture.test.tsx`, `components/Modal/modal-fixtures.smoke.test.tsx`.

```bash
pnpm test -- --runTestsByPath \
  cosmos/cosmos-scenarios-filters.fixture.test.tsx \
  cosmos/cosmos-scenarios-advertisement.fixture.test.tsx \
  cosmos/cosmos-scenarios-home-marketing-wrappers.fixture.test.tsx
```
