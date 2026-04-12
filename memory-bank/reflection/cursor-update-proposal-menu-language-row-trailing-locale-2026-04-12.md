# Cursor update proposal — `menu-language-row-trailing-locale-2026-04-12`

## New rules recommended

- Нет обязательных новых правил: паттерн «**`SettingsActionRowModel.value`** = краткое текущее значение у шеврона» уже укладывается в существующий **carelink-playbook** (composition, Triple Split в Connected).

## Template improvements

- В шаблоне/чеклисте **settings-like rows** (если появится в `.cursor`): явно перечислить поля **`SettingsActionRowModel`**: **`label`**, опционально **`value`**, **`badgeCount`**, **`leftIcon`**, **`onPress`**.

## Discovered patterns

- **`MenuHome` + `LanguageContext`:** любые производные от **`locale`** строки в **`useMemo`** для меню должны включать **`locale`** в deps, даже если рядом стоит **`...linguiMemoDeps(i18n)`**.

## Fixes needed

- Не выявлено: правила про Lingui deps уже покрыты **ADR-20260411** и **`linguiMemoDeps`**.

## Tool recommendations

- Нет.
