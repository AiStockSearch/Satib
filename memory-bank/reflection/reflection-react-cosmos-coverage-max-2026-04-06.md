# Reflection — react-cosmos-coverage-max (v1, 2026-04-05 / 2026-04-06)

## Summary

Эпик **вариант C**: инвентаризация (**172** кандидата) → приоритетные волны **CC-W1–W4** (по **10** компонентов, колокированные `*.fixture.tsx` + агрегаторы Jest в `satib/cosmos/cc-w{1..4}-wave*.fixture.test.tsx`) → **CC-Z.1**: остаток **40** путей с **`hasFixture=defer`** и явной § в hub. **RFC** переведён в **done (v1)**. Архив задачи не создавался: процессный эпик без единого большого PR кода: снимок — hub + `progress.md` + эта reflection.

**Артефакты formal `/reflect` (Level 2):**

- **ADR:** `memory-bank/decisions/adr-20260405-react-cosmos-queue-waves-jest-defer.md`
- **R&D:** `memory-bank/creative/rnd-react-cosmos-fixture-jest-mounting-2026-04-05.md`
- **Cursor update proposal:** `memory-bank/reflection/cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md`

## What went well

- Единый **канон очереди** в feature hub убрал споры «что ещё в Cosmos».
- Повторяемый шаблон волны: hub → фикстуры → один файл smoke в `satib/cosmos/` с **`jest.mock('expo-symbols')`** + **`renderWithRestyle`** + **`LinguiProvider`**.
- Явный **defer** лучше бесконечной очереди `no`: демо `AppTextField`, connected-слои, нативная карта и крупные screen-shell вынесены в follow-up **W5+**.

## Challenges

- **`PushNotificationPromptModal`** под Jest: цепочка **`ModalWrapper` → StatusBar** требовала **`clearImmediate`** в Node — решение: локальный мок **`ModalWrapper`** в **`cc-w4-wave4.fixture.test.tsx`** (только smoke).
- Компоненты с **`SymbolView`**: стабильный мок **`expo-symbols`** обязателен во всех волновых тестах.

## Lessons learned

- **Smoke-фикстуры** не обязаны дублировать полный прод-провайдерный стек; допустимы узкие моки, если цель — «не падает при монтировании» и нет обхода важной бизнес-логики.
- **`hasFixture: defer`** в таблице — нормальный способ закрыть **CC-Z.1** без срыва сроков на тяжёлые connected/native блоки.

## Process improvements

- **SC-M7** и эпик согласованы: новый заметный UI → колокированная фикстура; волны эпика добили массовый хвост молекул/организмов/экранных компонентов в scope RFC.
- **CC-M0.4** (`wrapForFixtureUi`) остаётся defer — образец **`sc-m6-screen-decomposition.fixture.test.tsx`** достаточен для текущих волн.
- Закрытие **CC-Z.1** через **`defer` + группы причин** в hub даёт читаемый бэклог без «висящих» `no`.

## Technical improvements

- Четыре стабильных **волновых агрегатора** Jest с общим паттерном (`expo-symbols`, `renderWithRestyle`, `LinguiProvider`).
- Документированный обход **StatusBar / `clearImmediate`** для одного кейса (волна 4) без изменения глобального `jest.setup` в рамках эпика.

## Business insight / capability

- **DX и регрессия UI:** для **132** путей в scope есть Cosmos-фикстуры и CI-ловушка поломки монтирования (Jest smoke); оставшиеся **40** явно отмечены как отложенные с причиной — планирование **W5+** и приоритизация продукта не смешиваются с «невидимым» долгом.

## New ideas & opportunities

- **CC-W5+** по группам из § defer hub (карта, listing blocks, advertisement modals, connected-heavy).
- **Один полифилл таймеров** в `jest.setup.ts` — убрать дублирование моков `ModalWrapper` при следующей волне с модалками.
- Опционально: лёгкий **скрипт сверки** «новый `*.tsx` в scope → строка в hub» (pre-commit или CI advisory).

## Risks & vulnerabilities

| Риск | Митигация / статус |
|------|---------------------|
| Строки **`defer`** устаревают при переименовании файлов | При рефакторинге путей синхронизировать hub; занесено в Backlog как напоминание |
| Smoke + моки скрывают интеграционные баги модалок | Ручной **`pnpm cosmos`**; отдельные RNTL по фичам при регрессии |
| Рост времени **`pnpm test`** при **W5+** | Дробить волны; при необходимости `jestMount=subset` в таблице (RFC) |

## Next steps

- Продуктовый приоритет: **CC-W5+** из списка **defer** в hub (карта, listing hero/seller, advertisement modals, и т.д.).
- При росте числа волновых тестов — рассмотреть общий **`clearImmediate`/`setImmediate` полифилл** в **`jest.setup.ts`** вместо точечных моков **`ModalWrapper`** (см. Backlog).
- Ручной **`pnpm cosmos`** на фикстурах последних волн — перед релизом/DX-ревью.
- Опционально: **`/change-cursor`** по `cursor-update-proposal-react-cosmos-coverage-max-2026-04-06.md`.
