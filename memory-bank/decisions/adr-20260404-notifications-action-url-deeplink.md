# ADR-20260404: Notifications `ui.actionUrl` — whitelist deep-link (лента + push)

**Status:** Accepted (2026-04-04)  
**Context:** RFC `profile-stack-balance-rntl-notifications-deeplink-2026-04-04` (B3), EC-08; базовый MVP в `adr-20260325-notifications-backend-integration.md` (actionUrl в UI без произвольной навигации).

## Decision

1. **Единый резолвер** — чистая функция `resolveNotificationActionUrl` (`satib/core/notifications/resolveNotificationActionUrl.ts`), табличные Jest-тесты.
2. **Только whitelist** — неизвестные строки → `none` (нет `Linking` / `navigate`). Исключение: вид `linking` зарезервирован в типе `NotificationActionResolution` для будущих явно разрешённых внешних URL.
3. **Формат v1 (interim Q1):**
   - Схема приложения **`satib:`** (совпадает с `app.json` → `scheme`).
   - Относительные пути от корня: `/notifications`, `/details/<itemId>`, …
   - **HTTPS:** только хосты из `NOTIFICATION_ACTION_URL_ALLOWED_HTTPS_HOSTS` (`satib.uz`, `www.satib.uz`, `dev.satib.uz`) и те же логические пути (в т.ч. префикс `/app/` для универсальных ссылок).
4. **Цели v1 (interim Q2):** `notifications`, `chats`, `home`/`feed`, `profile`, `favorites`, `details` (+ `itemId`), `chat` (+ `chatId`/`title`), `settings`, `wallet`/`mywallet`, `notificationssettings` — с учётом вложенного стека **Profile** для экранов из profile-tab.
5. **Выполнение:** `applyNotificationActionResolution` — `rootNavigationRef.navigate('App', …)` или `Linking.openURL` для `linking`.
6. **Лента:** модалка деталей + опциональная третья кнопка (`ActionModal` tertiary); тап по CTA закрывает модалку и вызывает `apply` (после `hideModal`).
7. **Push:** `PushNotificationsRuntime` `onNotificationResponse` использует тот же резолвер + `apply` вместо безусловного `Linking.openURL`.

## Consequences

- Бэкенд должен слать URL из whitelist или договорённый `satib://…`; расширение — правка резолвера + тесты + этот ADR/RFC.
- Произвольные https-URL на разрешённом хосте **без** известного пути не открываются (безопасность).

## Related

- `memory-bank/rfc/rfc-profile-stack-balance-rntl-notifications-deeplink-2026-04-04.md`
- `memory-bank/decisions/adr-20260325-notifications-backend-integration.md`
