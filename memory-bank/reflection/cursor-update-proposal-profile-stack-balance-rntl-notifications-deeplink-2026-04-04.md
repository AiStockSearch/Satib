# Cursor Update Proposal — `profile-stack-balance-rntl-notifications-deeplink-2026-04-04`

Предложения для `/change-cursor` на основе эпика (баланс + RNTL + notifications deeplink).

## New Rules Recommended

- **Короткий пункт в playbook / satib-notifications skill:** при добавлении полей в **screen copy** типов (`*ScreenCopy`) — обновлять **все** Cosmos/default fixtures, которые собирают объект copy вручную (`copyStub`), и гонять хотя бы `tsc` по затронутым файлам или полный type-check в CI-таргете.
- **Паттерн «modal → navigate»:** после закрытия модалки навигация должна быть **синхронной** или через `requestAnimationFrame`/interaction completion, но не через `queueMicrotask` без явной причины — иначе Jest fake timers и RNTL `act` дают ложнозелёные/красные тесты.

## Template Improvements

- **Fixture шаблон для экранов с `copy` prop:** вынести factory `makeScreenCopy(overrides)` рядом с типом, чтобы новые поля добавлялись в одном месте.
- **ActionModal:** в документации колокации компонента упомянуть **primary/secondary/tertiary** и что tertiary используется для необязательной CTA (например deep-link).

## Discovered Patterns

- **Вложенная навигация:** экраны из profile-tab часто требуют `navigate('App', { screen: 'Profile', params: { screen: 'Settings', … } })` — это должно жить в одном резолвере, а не размазываться по UI.
- **Whitelist https:** список хостов + префикс пути безопаснее, чем «любой URL на своём домене».

## Fixes Needed

- Текущие workspace rules уже запрещают Expo Router — ок. Имеет смысл в **satib-api-module** или **satib-notifications** skill добавить ссылку на `resolveNotificationActionUrl` как на канон для новых notification-related deep links.

## Tool Recommendations

- В CI (когда появится таргет): `tsc --noEmit` на `satib` или постепенное включение `paths` только для `screens/Notifications/**` и `core/notifications/**` — не блокировать merge зелёными тестами при красном глобальном tsc без плана.
