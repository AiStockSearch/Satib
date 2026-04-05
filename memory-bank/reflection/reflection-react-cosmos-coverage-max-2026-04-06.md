# Reflection — react-cosmos-coverage-max (v1, 2026-04-05 / 2026-04-06)

## Summary

Эпик **вариант C**: инвентаризация (**172** кандидата) → приоритетные волны **CC-W1–W4** (по **10** компонентов, колокированные `*.fixture.tsx` + агрегаторы Jest в `satib/cosmos/cc-w{1..4}-wave*.fixture.test.tsx`) → **CC-Z.1**: остаток **40** путей с **`hasFixture=defer`** и явной § в hub. **RFC** переведён в **done (v1)**. Архив задачи не создавался: процессный эпик без единого большого PR кода: снимок — hub + `progress.md` + эта reflection.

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

## Process / DX

- **SC-M7** и эпик согласованы: новый заметный UI → колокированная фикстура; волны эпика добили массовый хвост молекул/организмов/экранных компонентов в scope RFC.
- **CC-M0.4** (`wrapForFixtureUi`) остаётся defer — образец **`sc-m6-screen-decomposition.fixture.test.tsx`** достаточен для текущих волн.

## Next steps

- Продуктовый приоритет: **CC-W5+** из списка **defer** в hub (карта, listing hero/seller, advertisement modals, и т.д.).
- При росте числа волновых тестов — рассмотреть общий **`clearImmediate`/`setImmediate` полифилл** в **`jest.setup.ts`** вместо точечных моков **`ModalWrapper`**.
- Ручной **`pnpm cosmos`** на фикстурах последних волн — перед релизом/DX-ревью.

## Risks

- Строки **`defer`** могут устареть при рефакторинге путей файлов — при переименовании компонентов обновлять hub-таблицу.
