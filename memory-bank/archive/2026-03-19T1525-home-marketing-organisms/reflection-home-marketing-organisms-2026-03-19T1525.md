# Reflection: Home Marketing Organisms

**Task ID**: `home-marketing-organisms`  
**Date**: 2026-03-19  
**Scope**: `satib` (React Native) — миграция `HomeContent` на глобальные `Marketing*` организмы, интеграционные тесты и фикстуры.

---

## Summary

Выполнена основная часть миграции `Home` на переиспользуемые маркетинговые блоки из `components/Organisms/Marketing`. Для композиционного уровня (`HomeContent`) закреплены integration-артефакты (fixture + test), проверены базовые интеракции и edge-cases для длинных/пустых списков.

---

## What Went Well

- RFC четко зафиксировал целевую архитектуру: перенос от локальных `Home*Block` к глобальным `Marketing*`.
- Структура "component + fixture + test + index" уже была применена для `MarketingAbout/Values/Features/Download/Map`, что ускорило интеграцию.
- Integration smoke в `HomeContent` быстро подтвердил, что сборка секций и ключевые CTA работают.
- Проверка через `pnpm test HomeContent.integration.test.tsx` проходит стабильно.

---

## Challenges

- В момент интеграции сохранилась смешанная композиция: `Marketing*` блоки уже подключены, но footer в `HomeContent` оставался из `NotFound` вместо профильного home/footer решения.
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

- Довести `HomeContent` до полностью самодостаточной композиции (без `NotFound` footer dependency).
- Завершить migration cleanup: удалить/свернуть локальные дубли `Home*Block`, которые больше не участвуют в рендере.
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

- **Открытый риск**: временная зависимость `HomeContent -> NotFoundFooter` создает слабую связность между фичами и может дать регресс при рефакторе `NotFound`.
- **Открытый риск**: отсутствие e2e (Maestro) не покрывает реальный навигационный путь Home -> Details в рантайме.
- **Закрытый риск**: базовые edge-cases по `values/features` (`items.length > 3` и `[]`) уже покрыты тестами организмов и integration smoke.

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

- Обновлен интеграционный тест-план для `HomeContent` (включая footer/social действия и migration assertions).
- Зафиксированы follow-ups для `.maestro` сценария и расширения integration checks.

### Coverage gaps (backlog)

- Нет `.maestro` e2e сценария для Home primary path.
- Нет отдельного flow-check markdown по Home marketing flow.
- Нет полного integration coverage на social/footer interactions в текущем `HomeContent` тесте.

---

## Next Steps

1. Завершить миграцию footer на локальный/marketing блок без зависимости от `NotFound`.
2. Расширить `HomeContent.integration.test.tsx` проверками social CTA и footer-текстов.
3. Добавить `.maestro/home_content_primary_flow.yaml`.
4. После финального свитча удалить/свернуть локальные `Home*Block` дубли и обновить RFC статус на complete.
