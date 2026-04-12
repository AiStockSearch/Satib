# Reflection — MenuHome: trailing код локали («Язык»)

**task_id:** `menu-language-row-trailing-locale-2026-04-12`  
**Level:** 1 (UX-инкремент)  
**Дата:** 2026-04-12

## Summary

В **`MenuHome.connected`** для строки **`menu-language`** добавлено поле **`value: locale.toUpperCase()`**, которое уже поддерживается молекулой **`SettingsActionRow`** (текст слева от шеврона). В **`useMemo(blocks)`** в зависимости добавлен **`locale`** из **`LanguageContext`**, чтобы суффикс обновлялся при смене языка в модалке. RNTL фиксирует **`RU`** при дефолтной локали провайдера.

## What went well

- **Переиспользование API:** не понадобился новый компонент — достаточно **`SettingsActionRowModel.value`**.
- **Согласованность с процессом:** до имплементации зафиксирован **R&D** (`rnd-menu-language-row-trailing-locale-2026-04-12.md`), что сняло размытие «код vs полное имя языка».
- **Малый diff:** одна строка данных + одна зависимость + узкий тест.

## Challenges

- Нет отдельного RFC на пункт меню; контекст собран из R&D и существующего **`MenuHome`** / **`adr-20260411`** (deps для Lingui).

## Lessons learned

- Перед добавлением «вторичного» текста в настройках стоит проверить **`SettingsActionRow`**: **`value`**, **`badgeCount`**, **`leftIcon`** уже покрывают типовые паттерны iOS-like списков.
- Если **`value`** зависит от **`LanguageContext`**, недостаточно одного **`linguiMemoDeps(i18n)`** — явно включить **`locale`** в deps (защита от рассинхрона ссылки **`i18n`** и состояния контекста).

## Process improvements

- Для микро-UX по экранам меню достаточно **Level 1** + короткий **R&D** при неоднозначности представления (код vs локализованная подпись).

## Technical improvements

- Опционально: **`SettingsActionRow`** — отдельный визуальный тон для **`value`** (secondary foreground), см. Backlog.

## Business insight / capability

- Пользователь сразу видит **активный язык** в списке меню без открытия модалки — снижение когнитивной нагрузки и соответствие ожиданиям «как в системных настройках».

## New ideas & opportunities

- **Muted `value`:** визуально отделить суффикс от основного лейбла (как в референс-макете) — вынесено в **Backlog** (`[discovered-by: reflect]`).
- При появлении **`en`** в модалке выбора языка — убедиться, что **`onSubmitLanguage`** и **`selectedIds`** согласованы с **`AppLocale`**.

## Risks & vulnerabilities

- **Низкий:** длина **`value`** для кодов локали стабильна; **`maxWidth`** в стилях **`valueText`** не мешает `RU`/`UZ`/… .
- Секретов и сети задача не касалась.

## Decisions (Level 1 — без отдельного ADR)

| Решение | Обоснование |
|--------|-------------|
| Показывать **верхний регистр кода** (`RU`, …), а не полное имя языка | Компактность, совпадение с продуктовым референсом, без новых строк в каталогах. |
| Явный **`locale`** в deps **`blocks`** | R&D: гарантированное обновление trailing при смене языка. |

Канон по реактивности Lingui в соседних мемо: **`adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md`**.

## Document links

- **R&D:** `memory-bank/creative/rnd-menu-language-row-trailing-locale-2026-04-12.md`
- **RFC:** не требовался; при **`/archive`** при желании можно добавить однострочник в **`memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md`** → UX детали меню (не блокер).

## Next steps

- Опционально **`/archive`** снапшот (Level 1 — по желанию команды).
- Полный **`pnpm --dir satib test`** перед merge ветки.
