# R&D: монтирование Cosmos-фикстур в Jest (satib)

## Goal

Выбрать устойчивый паттерн **smoke-тестов** для колокированных `*.fixture.tsx`, чтобы волны эпика `react-cosmos-coverage-max` не ломали CI и не раздували поддержку.

## Approaches Compared

### Approach 1: Агрегирующий файл волны (`satib/cosmos/cc-wN-*.fixture.test.tsx`)

- **Description:** Импорт default-export объекта фикстур; `it.each` по одному представителю на компонент; общие `jest.mock` в начале файла.
- **Trade-offs:** мало файлов; централизованные моки (`expo-symbols`); при добавлении варианта — обновить таблицу `it.each`. Минус: агрегатор «знает» о всех путях волны.

### Approach 2: Колокированный `Component.fixture.test.tsx` на каждый компонент

- **Description:** Рядом с фикстурой — тест, монтирующий все или subset ключей `export default { … }`.
- **Trade-offs:** лучше локальность; больше дублирования `renderWithRestyle` + `LinguiProvider` + моков; больше файлов в PR.

### Approach 3: Расширенный `wrapForFixtureUi` (Lingui + NavigationContainer + RQ)

- **Description:** Единый хелпер в `satib/test-utils/` по образцу `sc-m6-screen-decomposition.fixture.test.tsx`.
- **Trade-offs:** меньше копипаста при массовом переходе; в v1 эпика **отложено** (CC-M0.4 defer) — текущих волн хватает лёгкой обёртки.

## Comparison

| Criteria | Approach 1 (агрегатор) | Approach 2 (колокация теста) | Approach 3 (хелпер) |
|----------|------------------------|-------------------------------|---------------------|
| Скорость внедрения волны | Высокая | Средняя | После реализации хелпера — высокая |
| Дублирование моков | Низкое внутри волны | Высокое | Низкое |
| Локализация сбоя | По имени кейса в агрегаторе | По файлу | Зависит от использования |
| Покрытие тяжёлых провайдеров | Частично (точечные моки) | То же | Выше потенциал |

## Recommendation

Для **волн CC-W1–W4** принят **Approach 1** + минимальная обёртка **`renderWithRestyle` + `LinguiProvider`**; **`expo-symbols`** мокать в файле волны. Для компонентов с **ModalWrapper / StatusBar** — **точечный мок** модуля или полифилл таймеров в **`jest.setup`** (follow-up). Переход к **Approach 3** — когда появится второй класс фикстур с одинаковым стеком провайдеров и дублирование > ~20 строк на тест.

## References

- `satib/cosmos/cc-w4-wave4.fixture.test.tsx` (мок `ModalWrapper`)
- `satib/test-utils/renderWithRestyle.tsx`
- RFC § Edge Cases: `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md`
- ADR: `memory-bank/decisions/adr-20260405-react-cosmos-queue-waves-jest-defer.md`
