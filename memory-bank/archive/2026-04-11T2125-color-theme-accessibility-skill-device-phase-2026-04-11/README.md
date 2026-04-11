# TASK ARCHIVE: Color & Theme Accessibility Review — фаза 4 «Devices»

## METADATA

- **Task ID:** `color-theme-accessibility-skill-device-phase-2026-04-11`
- **Dates:** 2026-04-11 (plan → skill edit → `/reflect` → `/archive`)
- **Complexity:** Level 1 (process / agent skill documentation)
- **Archive path:** `memory-bank/archive/2026-04-11T2125-color-theme-accessibility-skill-device-phase-2026-04-11/`

## SUMMARY

В скилле **Color & Theme Accessibility Review** добавлена **фаза 4 — Devices**: матрица устройств (iOS/Android, плотность, ОС, масштаб шрифта), чеклист прогона, артефакты отчёта (device run log, именование скринов, `device_specific`), эмулятор vs физика, опциональная метрика `device_score`, связь с Maestro. Обновлены frontmatter скилла, таблица фаз, формат summary отчёта, блок «Автоматизация», примечание о пропущенных фазах.

## PROBLEM

После обсуждения паритета iOS/Android по экрану Details требовался **воспроизводимый процесс** мультидевайс-приёмки поверх фаз Palette → Molecules → Organisms; его не было в скилле как явной фазы.

## REQUIREMENTS

- Зафиксировать в агент-скилле минимальную матрицу устройств и чеклист.
- Связать с отчётностью (scores, device log).
- Не смешивать с заменой RFC/кода приложения.

## IMPLEMENTATION

- Изменён файл **`.cursor/skills/color-theme-accessibility-review/SKILL.md`** (локально у разработчика; каталог `.cursor/` в `.gitignore` репозитория — канон процесса дублируется в этом архиве текстом и снапшотами reflection/cursor proposal).
- Memory Bank: reflection, cursor proposal, `tasks.md` / `progress.md` / `activeContext.md` / `decisionLog.md`, пункты Backlog (`[discovered-by: reflect]`).

## TESTING

- **Код / Jest:** не применимо — изменения только в процессной документации и Memory Bank.
- **Проверка:** наличие reflection-файла перед `/archive`; чтение скилла на полноту секции фазы 4.

## LESSONS LEARNED

- Паритет «лоска» iOS/Android требует явной фазы **после** токенов и UI-компонентов.
- `device_score` осмысленен только вместе с явной матрицей и build id в логе прогона.

## IMPACT

- Агенты и люди получают единый чеклист для приёмки цвета/контраста/паритета на девайсах.
- Связь с эпиком **`android-details-ui-parity`** (код + ADR) остаётся в канонических путях `memory-bank/`.

## RELATED FLOW

- Опционально: прогон фазы 4 на flow **Details / отзывы / продавец** после стабилизации билда.

## REFERENCES

- **Reflection (канон):** `memory-bank/reflection/reflection-color-theme-accessibility-skill-device-phase-2026-04-11.md`
- **Cursor proposal (канон):** `memory-bank/reflection/cursor-update-proposal-color-theme-accessibility-skill-device-phase-2026-04-11.md`
- **Снапшоты в этой папке:** `reflection-color-theme-accessibility-skill-device-phase-2026-04-11-snapshot.md`, `cursor-update-proposal-color-theme-accessibility-skill-device-phase-2026-04-11-snapshot.md`
- **Связанный код-эпик:** `memory-bank/features/android-details-ui-parity/README.md`, ADR `memory-bank/decisions/adr-20260411-listing-details-ui-tokens.md`
