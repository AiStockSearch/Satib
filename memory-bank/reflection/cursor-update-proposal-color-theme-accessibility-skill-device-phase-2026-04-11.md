# Cursor Update Proposal — `color-theme-accessibility-skill-device-phase-2026-04-11`

## Что уже сделано в `.cursor`

- Скилл **`color-theme-accessibility-review`**: добавлена **фаза 4 — Devices** (матрица, чеклист, артефакты, `device_score`, Maestro), обновлены summary отчёта и frontmatter.

## New Rules Recommended

- Не требуется отдельное правило: достаточно ссылки из существующих правил на скилл при задачах «тема / контраст / паритет iOS/Android».

## Template Improvements

- Опционально: в шаблон PR для UI-полиша добавить подпункт **Device matrix** (копипаст из фазы 4 скилла) — при появлении org-wide PR template.

## Discovered Patterns

- **Палитра + девайсы:** токены и Cosmos закрывают «математику» контраста; **физика/вторая ОС** закрывают восприятие «лоска» и OEM-отличия.

## Fixes Needed

- В **`memory-bank/style-guide.md`** (при следующем осмысленном редактировании файла пользователем) можно одной строкой отослать к скиллу: «мультидевайс — фаза 4 в `color-theme-accessibility-review`». Сейчас не правили файл вне явного запроса.

## Tool Recommendations

- Maestro уже упомянут в скилле; при появлении CI screenshot pipeline — дополнить скилл ссылкой на job/артефакты.
