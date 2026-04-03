# Reflection — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`

**Дата:** 2026-04-04  
**Сложность:** Level 2–3  
**RFC:** `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`  
**ADR (формализация B3):** `memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md`  
**R&D:** `memory-bank/creative/rnd-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`  
**Cursor proposal:** `memory-bank/reflection/cursor-update-proposal-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`

## Summary

Эпик из трёх веток (B1 баланс, B2 RNTL, B3 whitelist `ui.actionUrl`) доведён до merge-ready: контракт баланса зафиксирован тестами, профильные flow покрыты расширенными Jest-сценариями, deep-link из ленты и из push проходит через **один pure-резолвер** и **один apply-слой** с явным запретом произвольной навигации.

## What Went Well

- **Параллель B1/B2** ускорил поставку: баланс и тесты форм не блокировали уведомления.
- **Табличные unit-тесты** резолвера дают быстрый регресс при расширении whitelist.
- **Синхронный apply после `hideModal`** убрал гонки с fake timers в connected-тестах (vs `queueMicrotask`).
- **Расширение `ActionModal` tertiary** переиспользуемо для других модалок с третьей CTA.

## Challenges

- **Вложенный стек Profile** для Settings / Wallet / NotificationsSettings потребовал явного маппинга в резолвере, а не «корневых» имён экранов.
- **HTTPS universal links** ограничены хостами + путями — продукт и бэк должны согласовывать префикс `/app/…`.
- **Полный `tsc` в satib** остаётся красным из-за накопленного tech debt вне эпика; зона уведомлений после правок типобезопасна точечно.

## Lessons Learned

- Любое новое поле в `NotificationsScreenCopy` нужно сразу прокидывать в **Cosmos fixture** (`copyStub`), иначе `tsc` ловит это только при полном type-check.
- Моки Jest с неиспользуемыми параметрами (`id`) ломают сборку при `noUnusedLocals` — префикс `_` или опускание имени.

## Process Improvements

- Для эпиков с **Open Questions** в RFC полезно явно помечать **interim v1** в тексте RFC в момент merge B3, чтобы не блокировать поставку ожиданием «идеального» ответа продукта.
- После добавления строк Lingui — **extract + en msgstr** для новых `msgid` в том же PR, что и UI.

## Technical Improvements

- Выделены `resolveNotificationActionUrl`, `applyNotificationActionResolution`, тип `NotificationActionResolution` — граница для будущего единого linking-реестра.
- Push и in-app лента разделяют поведение без дублирования логики открытия URL.

## Business Insight / New Units

- Пользователь может перейти из **push** и из **детальной модалки уведомления** на согласованный набор экранов (объявление, чат, настройки и т.д.) без ручного копирования ссылок — при условии что бэк шлёт URL из whitelist.
- Сигнал для продукта/аналитики: можно считать успешные `apply` по разрешённым шаблонам (отдельная задача инструментирования).

## New Ideas & Opportunities

- Свести **React Navigation `linking` config** и whitelist резолвера в один источник правды (codegen или shared map).
- Maestro / e2e: сценарий «push tap → ожидаемый экран» на стенде.
- Расширить `linking`-ветку типа для явно разрешённых внешних URL (сейчас зарезервировано в типе, по умолчанию `none`).

## Risks & Vulnerabilities

| Риск | Статус |
|------|--------|
| Расхождение путей бэка и whitelist | Mitigated: тесты + ADR; остаётся процесс согласования при новых экранах |
| Открытие произвольного https на доверенном хосте | Closed: неизвестный path → `none` |
| Дрейф `satib:` scheme vs `app.json` | Accepted: документировано в ADR; ручная синхронизация до codegen |

## Next Steps

1. **`/archive`** — снимок `tasks` / `progress` / RFC hub, immutable папка архива.
2. По желанию: **`/agent audit`** если менялись зоны auth/navigation (в этом эпике — косвенно, через навигацию).
