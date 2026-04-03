# R&D — Notifications `ui.actionUrl`: как безопасно открывать цели (лента + push)

**Task ID:** `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`  
**Связь:** RFC § Branch C, ADR `adr-20260404-notifications-action-url-deeplink.md`

## Goal

Выбрать способ превратить строку `ui.actionUrl` из API/push в **детерминированное** действие (навигация внутри приложения или открытие URL), без произвольного `navigate(userString)` и без «открыть любой https».

## Approaches Compared

### A. Только React Navigation `linking` + `Linking.openURL`

- **Описание:** Парсинг URL целиком через конфиг `linking` из `NavigationContainer`; неразрешённые URL не матчятся.
- **Плюсы:** Один механизм с deep links из OS.
- **Минусы:** Сложнее вложенные стеки (`App` → таб → nested stack); push-handler и модалка должны либо дублировать логику, либо вызывать `linking.getStateFromPath` с копией конфига. Риск рассинхрона с `app.json` / universal links.

### B. Pure-резолвер → `NotificationActionResolution` + тонкий `apply` (выбрано)

- **Описание:** `resolveNotificationActionUrl(raw): { kind, payload }` без побочных эффектов; `applyNotificationActionResolution` вызывает `rootNavigationRef.navigate('App', …)` или `Linking.openURL`.
- **Плюсы:** Один вызов из **ленты** и из **push**; табличные Jest-тесты без навигатора; явный whitelist хостов для https; проще маппинг экранов внутри Profile stack.
- **Минусы:** Дублирование «знаний о путях» относительно `linking` до тех пор, пока не сольют в общий реестр.

### C. Динамический реестр с бэка (remote config маршрутов)

- **Описание:** Сервер отдаёт таблицу `pattern → screen`; клиент матчит.
- **Плюсы:** Гибкость без релиза приложения.
- **Минусы:** Риск подмены/ошибок конфига, усложнение security review; non-goal для текущего эпика.

## Comparison

| Критерий | A linking-only | B resolver + apply | C remote registry |
|----------|----------------|--------------------|--------------------|
| Безопасность | Средняя (зависит от конфига) | Высокая (явный whitelist) | Ниже без подписи |
| Два entry (push + modal) | Дублирование или общий helper | Естественно единый | Единый |
| Тестируемость | Средняя | Высокая (pure) | Средняя |
| Поддержка | Одна конфигурация | Резолвер + позже merge с linking | Высокая сложность |

## Recommendation

**B** для v1: минимальный риск, максимальная предсказуемость и тестируемость. В backlog вынести **унификацию с `linking`** (подход A как долгосрочный target, реализуемый поверх того же типа `NotificationActionResolution`).

## References

- `satib/core/notifications/resolveNotificationActionUrl.ts`
- `satib/core/notifications/applyNotificationActionResolution.ts`
- `memory-bank/decisions/adr-20260404-notifications-action-url-deeplink.md`
