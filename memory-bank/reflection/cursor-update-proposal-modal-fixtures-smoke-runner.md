# Cursor Update Proposal — modal-fixtures-smoke-runner

## New Rules Recommended

- Для modal fixture family в `satib/components/Modal` обязательный минимум:
  - `*.fixture.tsx`
  - покрытие в агрегированном `modal-fixtures.smoke.test.tsx`.
- При добавлении модалок с `FlatList/SectionList` в fixtures сразу учитывать `act(...)`-безопасный test setup.

## Template Improvements

- Добавить шаблон для агрегированного fixture smoke runner:
  - единый список fixture import-ов;
  - универсальный render harness;
  - baseline mocks (`ModalWrapper`, `ModalDraftWrapper`, `expo-symbols`, `SmoothToggleSwitch`).

## Discovered Patterns

- Для cross-fixture smoke suite лучше изолировать wrapper/runtime слой, а не мокать по месту каждый fixture.
- Фикстуры с внешними image URL создают нестабильность CI/offline; предпочтительны локальные mock-assets.

## Fixes Needed

- В правилах тестирования модалок добавить явный пункт про warning hygiene (`VirtualizedList ... not wrapped in act(...)`).
- Добавить guidance, как проверять interaction-минимум (например наличие primary CTA) без превращения smoke-suite в integration suite.

## Tooling Suggestions

- Добавить npm script alias: `test:modal-fixtures-smoke`.
- Вынести shared modal test mocks/polyfills в отдельный helper в `satib/test-utils`.
