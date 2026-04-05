# ADR-20260405: React Cosmos — очередь в hub, волны, Jest-smoke и defer остатка

## Status

Accepted

## Context

Нужно было **масштабно** поднять покрытие **React Cosmos** и зеркальный **Jest**-монтирование для UI в `satib` (молекулы, организмы, экранные компоненты) без «немого» долга и без обязательного CI Cosmos в v1. Риски: раздувание времени `pnpm test`, провайдерный ад, незакрытая очередь с висящими `no`.

## Decision

1. **Единый канон очереди** — таблица в `memory-bank/features/react-cosmos-coverage-max/README.md` (`path`, `hasFixture` **yes / defer**, `priority`, `wave`, `jestMount`, `notes`).
2. **Инкремент волнами** (**8–15** компонентов): на волну — колокированные `*.fixture.tsx` (`export default { … }`) + один агрегирующий smoke в `satib/cosmos/cc-wN-waveN.fixture.test.tsx`.
3. **Jest-smoke по умолчанию:** `renderWithRestyle` + `LinguiProvider`; **`jest.mock('expo-symbols')`** там, где есть `SymbolView`.
4. **Закрытие эпика v1 без полного покрытия:** остаток очереди помечается **`hasFixture=defer`** с группировкой причин в § hub (**CC-Z.1**), а не бесконечным `no`.
5. **Точечные моки** допустимы для smoke (напр. `ModalWrapper` в тесте волны 4), если цель — регресс «монтирование не падает», а не E2E модалки.

## Alternatives Considered

### Option A: Только Cosmos без Jest на каждую волну

- **Pros:** меньше кода в репо, быстрее волны.
- **Cons:** нет регрессии в CI на поломку фикстур; расходится с RFC § Acceptance.

### Option B: Колокированный `*.fixture.test.tsx` на каждый компонент

- **Pros:** узкая связка фикстура ↔ тест.
- **Cons:** взрыв числа файлов и дублирование моков/обёрток; дольше поддерживать.

### Option C: Полный прод-стек провайдеров в каждом Jest-smoke

- **Pros:** ближе к рантайму.
- **Cons:** хрупкость (StatusBar / `clearImmediate`), медленнее тесты; избыточно для «smoke mount».

**Выбрано:** канон hub + **волны** + **агрегатор Jest** + **defer**; моки по необходимости (вариант близок к **C** из RFC process variant C, но с явным **defer** вместо бесконечной очереди).

## Consequences

- **Positive:** предсказуемый процесс PR; зелёный `pnpm test` ловит поломку фикстур; продуктовые приоритеты явно отделены от техдолга (**defer**).
- **Negative:** агрегаторы нужно обновлять при добавлении ключей фикстур; строки **defer** требуют синхронизации при переименовании файлов.
- **Risks:** чрезмерное полагание на моки может скрыть реальные интеграционные ошибки модалок — компенсация: ручной `pnpm cosmos`, отдельные RNTL-тесты фич.

## References

- RFC: `memory-bank/rfc/rfc-react-cosmos-coverage-max-2026-04-06.md`
- Hub: `memory-bank/features/react-cosmos-coverage-max/README.md`
- Политика новых UI: `memory-bank/progress.md` § SC-M7; `memory-bank/decisions/adr-20260326-cosmos-fixtures-and-test-hardening.md` (смежный контекст фикстур/Jest)
- Код smoke: `satib/cosmos/cc-w1-wave1.fixture.test.tsx` … `cc-w4-wave4.fixture.test.tsx`
- Reflection: `memory-bank/reflection/reflection-react-cosmos-coverage-max-2026-04-06.md`
