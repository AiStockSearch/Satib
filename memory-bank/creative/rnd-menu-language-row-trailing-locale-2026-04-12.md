# R&D: отображение текущей локали в строке «Язык» (меню)

**Date:** 2026-04-12  
**Task:** `menu-language-row-trailing-locale-2026-04-12`  
**Status:** final  
**Triggered by:** /rnd (standalone)

## Research Question

Как лучше показать **текущий выбранный язык** справа от подписи «Язык» и **слева от шеврона** на экране `MenuHome`, не дублируя лишнюю инфраструктуру и сохраняя реактивность при смене `locale`?

## Constraints (non-negotiable)

- Stack: React Native (Satib) + TypeScript; навигация только React Navigation.
- Строки меню строятся через **`SettingsActionRow`** / **`SettingsActionRowModel`**; Lingui — в Connected, готовые строки во View.
- Реактивность при смене языка: мемо с копи из Lingui должен учитывать **`i18n.locale`** (**`linguiMemoDeps(i18n)`**, ADR `memory-bank/decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md`); см. также фиксацию меню в `memory-bank/decisions/adr-20260412-lingui-json-catalogs-metro-runtime.md`.
- Существующие ADR **не запрещают** trailing-value в настройках; паттерн «label + value + chevron» уже заложен в молекуле.

## As-is (код)

- `satib/screens/MenuHome/MenuHome.connected.tsx` — пункт **`menu-language`** задаёт только **`label`** и **`onPress`** (модалка языка).
- `satib/components/Molecules/SettingsActionRow/SettingsActionRow.tsx` — при **`row.value`** уже рендерится текст **перед** `chevron.right` в правой колонке (`flexDirection: 'row'`, `gap`).

## Options

### Option 1 — Компактный код локали (`RU`, `UZ`, `KK`, `TG`)

**Идея:** в объекте строки для `menu-language` задать **`value: locale.toUpperCase()`** (или явный `Record<AppLocale, string>`), где `locale` из **`useLanguage()`**.

**Плюсы реализации:** одна строка в Connected; не нужны новые переводы; совпадает с референс-скрином «RU»; предсказуемая ширина.  
**Deps:** добавить **`locale`** в зависимости **`useMemo`** для `blocks` (наряду с **`...linguiMemoDeps(i18n)`**), чтобы значение обновлялось даже при рассинхроне ссылок `i18n` / контекста на кадр.

### Option 2 — Локализованное имя языка (как в модалке)

**Идея:** взять **`label`** из того же списка, что и **`languageItems`** (например, по `id === locale`), и передать в **`value`**.

**Плюсы:** в строке читается полное название («Русский»).  
**Минусы:** длиннее, возможен **`numberOfLines={1}`** + **`maxWidth`** у value в `SettingsActionRow`; при смене UI-языка меняется и trailing (может быть желательно, но не как на референсе «RU»).

### Option 3 — Расширение молекулы (`valueTone`, отдельный цвет)

**Идея:** на референсе value визуально **secondary**; сейчас **`value`** красится в **`foregroundRegular`** как основной текст. Добавить опциональный **`valueColor`** / **`valueVariant: 'muted'`** и токен **`foregroundSecondary`** (или существующий secondary из темы).

**Плюсы:** визуальный паритет iOS Settings.  
**Минусы:** шире diff, нужны fixture/test на молекулу; не обязательно для MVP отображения кода локали.

## Trade-offs

| Criterion | Option 1 (код) | Option 2 (имя) | Option 3 (+ muted) |
|-----------|----------------|----------------|---------------------|
| Security | N/A | N/A | N/A |
| Go/RN compatibility | N/A | N/A | N/A |
| Performance | Минимум | Минимум | Минимум |
| Maintainability | Высокая (явная мапа `locale` → строка) | Средняя (дублирование с items модалки) | Средняя (API молекулы) |
| Docker/CI impact | Нет | Нет | Нет |
| Time to implement | ~15 мин + тест на deps/value | ~30 мин | 1–2 ч |

## Recommendation

**Option 1** рекомендован как основной путь для `/build`: использовать уже существующее поле **`SettingsActionRowModel.value`** и вывести **верхний регистр кода локали** (`ru` → `RU`), с явным **`locale`** в deps **`useMemo(blocks)`**.

**Rationale:** молекула уже поддерживает UX «значение у стрелки»; отдельный UI-компонент не нужен. Код локали совпадает с продуктовым референсом, не тянет Lingui в длину и не раздувает строки каталога. Опциональный follow-up — **Option 3**, если дизайн зафиксирует muted trailing value.

## Impact on RFC / ADR

- **RFC:** при желании — короткое дополнение к `memory-bank/rfc/rfc-menu-stack-navigation-2026-04-09.md` (секция UX меню); не блокер.
- **ADR:** новый не требуется (используется существующая модель строки).
- **Contradicts existing ADR:** NO.

## References

- `satib/components/Molecules/SettingsActionRow/SettingsActionRow.tsx` — рендер `row.value` + chevron.
- `satib/screens/MenuHome/MenuHome.connected.tsx` — сборка `blocks`, `useLanguage()`, модалка языка.
- `memory-bank/decisions/adr-20260411-lingui-memo-locale-deps-realtime-reactivity.md`
- `memory-bank/creative/rnd-menu-stack-navigation-2026-04-09.md` (навигация MenuStack; не про trailing value).
