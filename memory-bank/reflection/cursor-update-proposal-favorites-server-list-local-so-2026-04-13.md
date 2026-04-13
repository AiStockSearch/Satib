# Cursor update proposal — `favorites-server-list-local-so-2026-04-13`

## New rules recommended

- В **чеклисте PR** для изменений в избранном: запуск **`pnpm test:favorites`** (или документировать в `memory-bank/systemPatterns.md` раздел «Favorites / Jest»).
- Паттерн: экран, который использует **`useAuth`**, в smoke-тестах фикстур — минимум **`AuthProvider`** (+ при необходимости **`AutoSignIn`** и моки `favoritesApi`).

## Template improvements

- Triple-split / connected: при **merge** серверного RQ и локального стора явно фиксировать в комментарии **какой источник главный для видимости строк** (здесь: pin ∩ list).

## Discovered patterns

- **`mapFavoriteAdDtoToCard`** с константой **`isLiked: true`** опасен, если список живёт параллельно с **toggle pin** — производные поля лучше вычислять в connected или передавать флагом из SoT.
- **`serverIds`** для «хвоста» брать с **полного** `query.data`, а фильтр отображения — с пересечением и **`pinned`**.

## Fixes needed

- В **`carelink-playbook`** / **`systemPatterns`**: короткий пункт про **двойной источник** (RQ list + MMKV pin) для избранного — ссылка на ADR **ADR-20260413**.

## Tool recommendations

- Нет новых инструментов; достаточно существующего **`test:favorites`** в `satib/package.json`.
