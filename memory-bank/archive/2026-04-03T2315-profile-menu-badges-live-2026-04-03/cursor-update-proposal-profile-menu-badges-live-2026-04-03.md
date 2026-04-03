# Cursor Update Proposal — `profile-menu-badges-live-2026-04-03`

## Уже сделано в `.cursor`

- Добавлен skill **`.cursor/skills/satib-notifications/SKILL.md`** (pathPatterns, инсайды по шине, RQ, Profile vs Chats бейджи, тесты).

## Рекомендации дальше

### Rules / playbook

- В **carelink-playbook** или **api-logic-tests** одна фраза: **числовые бейджи в меню/настройках не хранить в `constants/*` шаблонах** — только в connected/view model.
- Упоминание skill **`satib-notifications`** в **memory-bank-feature-lifecycle** `link-graph-playbook.md` § Document links как опциональный пункт для notification-фич.

### AGENT.md / commands

- Одна строка в `AGENT.md` (раздел Skills / Notifications): ссылка на `satib-notifications` — по желанию пользователя.

### Шаблоны

- При генерации **Profile** или **settings rows** из констант — чеклист: `badgeCount` только если явно передано из хука/пропа.

## Discovered anti-patterns

- Дублирование **одинакового мок-числа** в двух соседних строках меню выглядит как баг синхронизации API — на самом деле **копипаста в константах**.

## Fixes needed

- Нет конфликта с правилами; при появлении линта на «magic badge in constants» — рассмотреть eslint локально для `profileMenu.ts` (низкий приоритет).
