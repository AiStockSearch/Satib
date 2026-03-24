# Reflection: Home Marketing Organisms

**Task ID**: `home-marketing-organisms`  
**Date**: 2026-03-19  
**Scope**: `satib` (React Native) — миграция `HomeContent` на глобальные `Marketing*` организмы, интеграционные тесты и фикстуры.

---

## Summary

Выполнен расширенный цикл миграции и тестирования: `Home`/`NotFound`/`HowToOrder` переключены на глобальные блоки (`Marketing*`, `LegalFooter`, `PrimaryCtaButton`), добавлены component-level и integration-level тесты по связанным экранам и организмам.

---

## What Went Well

- RFC четко зафиксировал целевую архитектуру: перенос от локальных `Home*Block` к глобальным `Marketing*`.
- Структура "component + fixture + test + index" уже была применена для `MarketingAbout/Values/Features/Download/Map`, что ускорило интеграцию.
- Integration smoke в `HomeContent` быстро подтвердил, что сборка секций и ключевые CTA работают.
- Проверка через `pnpm test HomeContent.integration.test.tsx` проходит стабильно.

---

## Challenges

- Требовалось синхронизировать сразу несколько слоев (`screens` + `organisms` + `molecules`) без ломки существующих integration-тестов.
- `MarketingContactsBlock` требует аккуратной проверки индексации SVG-иконок при разных длинах списка, чтобы не было визуальных артефактов.
- Отсутствует `flow-check` документ по Home-сценарию, поэтому test-plan собирался из RFC + текущего кода.

---

## Lessons Learned

- Для миграций UI-блоков лучше фиксировать "Definition of Integration Done": импорты, testIDs, integration-test assertions, fixture variants.
- Даже при успешном unit/integration smoke важно отдельно проверять согласованность "экранных" блоков (например footer и соц-кнопки), иначе остаются скрытые cross-feature зависимости.
- Поддержка единого public API через `index.ts` в каждом организме значительно упрощает массовое переключение импортов.

---

## Process Improvements

- Добавить отдельный `flow-check` по Home marketing flow (render + CTA + social actions + navigation to Details).
- При завершении миграции компонента использовать короткий чек-лист:
  1) нет импортов из чужих screen-блоков,  
  2) fixture покрывает default/empty/many-items,  
  3) integration test проверяет все интерактивные CTA.

---

## Technical Improvements

- `HomeContent` доведен до самодостаточной композиции (без зависимости от `NotFound` footer).
- Выполнен cleanup реэкспортов/shim-слоев в `NotFound` и `HowToOrder` с переходом на прямые импорты.
- Добавить `.maestro` сценарий для основного Home path (happy path).

---

## Business Insight / New Units

Эпик создал переиспользуемый "marketing content unit" для нескольких экранов: теперь маркетинговые секции можно собирать как конструктор, не дублируя JSX/styles в каждом screen. Это снижает стоимость дальнейших продуктовых экспериментов в промо-разделах.

---

## New Ideas & Opportunities

- Вынести footer в `MarketingFooterBlock` и использовать его как стандартный финальный блок в маркетинговых экранах.
- Добавить аналитические события для Home CTA (about/contact/store/social), чтобы измерять кликабельность маркетинговых секций.
- Подготовить `MarketingContactsBlock.fixture.tsx` с кейсами 0/1/5 контактов и разной длиной полей.

---

## Risks & Vulnerabilities

- **Закрытый риск**: удалена временная зависимость `HomeContent -> NotFoundFooter`, снижена cross-feature связность.
- **Открытый риск**: отсутствие e2e (Maestro) не покрывает реальный навигационный путь Home -> Details в рантайме.
- **Закрытый риск**: базовые edge-cases по `values/features/contacts` (`items.length > 3`, `[]`, `0/1/5`) покрыты тестами организмов и integration smoke.

---

## Testing & Coverage

### Existing artifacts

- `satib/components/Organisms/Marketing/MarketingAboutBlock/MarketingAboutBlock.fixture.tsx`
- `satib/components/Organisms/Marketing/MarketingAboutBlock/MarketingAboutBlock.test.tsx`
- `satib/components/Organisms/Marketing/MarketingValuesBlock/MarketingValuesBlock.fixture.tsx`
- `satib/components/Organisms/Marketing/MarketingValuesBlock/MarketingValuesBlock.test.tsx`
- `satib/components/Organisms/Marketing/MarketingFeaturesBlock/MarketingFeaturesBlock.fixture.tsx`
- `satib/components/Organisms/Marketing/MarketingFeaturesBlock/MarketingFeaturesBlock.test.tsx`
- `satib/components/Organisms/Marketing/MarketingDownloadBlock/MarketingDownloadBlock.fixture.tsx`
- `satib/components/Organisms/Marketing/MarketingDownloadBlock/MarketingDownloadBlock.test.tsx`
- `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.fixture.tsx`
- `satib/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock.test.tsx`
- `satib/screens/Home/components/HomeContent.integration.fixture.tsx`
- `satib/screens/Home/components/HomeContent.integration.test.tsx`

### New or updated in this reflection cycle

- Добавлены новые тестовые артефакты:
  - `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.fixture.tsx`
  - `satib/components/Organisms/Marketing/MarketingContactsBlock/MarketingContactsBlock.test.tsx`
  - `satib/components/Organisms/LegalFooter/LegalFooter.fixture.tsx`
  - `satib/components/Organisms/LegalFooter/LegalFooter.test.tsx`
  - `satib/components/Molecules/PrimaryCtaButton/PrimaryCtaButton.fixture.tsx`
  - `satib/components/Molecules/PrimaryCtaButton/PrimaryCtaButton.test.tsx`
  - `satib/screens/NotFound/components/NotFoundContent.test.tsx`
  - `satib/screens/HowToOrder/components/HowToOrderContent.test.tsx`
  - `satib/screens/Home/Home.connected.test.tsx`
  - `satib/screens/Favorites/components/WrapperFlatList.test.tsx`
  - `satib/screens/Favorites/components/SavedSearchCard.test.tsx`
  - `satib/screens/Favorites/components/FavoritesContent.test.tsx`
- Проверка: `pnpm test MarketingContactsBlock.test.tsx LegalFooter.test.tsx PrimaryCtaButton.test.tsx NotFoundContent.test.tsx HowToOrderContent.test.tsx Home.connected.test.tsx WrapperFlatList.test.tsx SavedSearchCard.test.tsx FavoritesContent.test.tsx` -> `9 passed, 16 tests`.

### Coverage gaps (backlog)

- Нет `.maestro` e2e сценария для Home primary path.
- Нет отдельного flow-check markdown по Home marketing flow.
- Нет полного integration coverage на social/footer interactions в текущем `HomeContent.integration.test.tsx`.

---

## Next Steps

1. Расширить `HomeContent.integration.test.tsx` проверками social CTA и footer-текстов.
2. Добавить `.maestro/home_content_primary_flow.yaml`.
3. Добавить `flow-check` документ для Home marketing flow.
