# RFC: Home Marketing Organisms

**Task ID**: `home-marketing-organisms`  
**Phase**: RESULT (in progress)  
**Last updated**: 2026-03-19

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

## Integration Notes

- В `HomeContent` по плану миграции должны использоваться глобальные `Marketing*` импорты.
- Для уровня композиции добавлены:
  - `satib/screens/Home/components/HomeContent.integration.fixture.tsx`
  - `satib/screens/Home/components/HomeContent.integration.test.tsx`

## Test Coverage

Покрыто:

- render-кейсы для `Marketing*`;
- interaction-кейсы для CTA и store-кнопок;
- edge `items.length > 3` для values/features;
- empty-list кейсы для values/features;
- интеграционный smoke для `HomeContent`.

Проверка:

- `pnpm test -- Marketing HomeContent.integration`
- результат: `6 passed, 14 tests`.

## Open Items

- Переключить `satib/screens/Home/components/HomeContent.tsx` на глобальные импорты `@/components/Organisms/Marketing/...`.
- Вынести `HomeContactsBlock` в `MarketingContactsBlock` (с фиксом индексирования SVG).
- После миграции удалить/свернуть локальные `Home*Block` дубли.

