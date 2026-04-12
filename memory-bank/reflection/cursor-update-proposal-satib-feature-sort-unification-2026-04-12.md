# Cursor update proposal — `satib-feature-sort-unification-2026-04-12`

Предложения для `.cursor/rules`, шаблонов и ревью на основе закрытого эпика унификации сортировки (Satib).

## Новые / уточняющие правила (рекомендуется)

- **Sort surfaces:** новые экраны с выбором sort через bottom sheet — только **`SortingModalConnected`** + данные из **`@/components/Feature/sort`** (билдеры, **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`**). Не добавлять второй `ModalWrapper` для того же паттерна.
- **Типы:** для строк модалки использовать **`SortChoiceOption`**; **`SortSelectOption`** — только legacy/минимальный базовый тип в Feature (см. deprecation в `sortChoice.types.ts`).
- **testID:** для опций списка — `` `${optionTestIDPrefix}-${id}` ``; префикс для product surface брать из **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`** или согласованного shim с явной ссылкой в **`modal-data-map.md`**.

## Шаблоны / snippets

- **Connected sort block:** `sortModalVisible` + `onSelect` + билдер опций из Feature + маппер sort/query в том же Connected или `data/*` — не в View.
- Чеклист перед PR: три вопроса — (1) откуда options, (2) куда уходит id после выбора, (3) стабильный testID префикс.

## Обнаруженные паттерны

- **Thin modal wrappers** (как **`AdvertisementSortModal`**) допустимы, когда нужны только иконки + i18n chrome без дублирования **`SearchableListModal`**.
- **Чистые билдеры** `SortChoiceOption[]` без Lingui внутри — строки готовятся в Connected; Feature остаётся тестируемым без i18n provider.

## Исправления в существующих правилах (при необходимости)

- В **`carelink-playbook`** / modal-разделе: явно указать, что **Cosmos smoke** для модалок живёт в **`modal-fixtures.smoke.test.tsx`** — при новой модалке сортировки не забыть дефолтный экспорт фикстур.
- Убедиться, что чеклист **«no Expo Router»** для `satib/**/*.ts(x)` остаётся в security-gate при `/build`.

## Инструменты

- Без смены стека; при росте surfaces — рассмотреть codegen строк **`SORT_SURFACE_OPTION_TEST_ID_PREFIX`** из одного enum с линтером «все ключи покрыты».

## Связанные артефакты

- Детальный gate-чеклист: **`cursor-update-proposal-satib-feature-sort-unification-2026-04-12-fs9.md`**
- Reflection: **`reflection-satib-feature-sort-unification-2026-04-12.md`**
- ADR: **`adr-20260412-satib-sort-ui-unified-feature-layer.md`**
