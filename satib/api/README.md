# satib/api — единый слой API

Цель: единообразно добавлять вызовы backend-сервисов, не размазывая сетевую логику по экранам.

## Структура

- `api/config.ts` — base URL и сборка путей.
- `api/http/` — http-клиенты (axios):
  - `createPublicAxiosClient()` — для публичных запросов (login/refresh и т.п.).
  - `createAuthenticatedAxiosClient()` — для защищённых запросов (Bearer + 401→refresh→retry).
- `api/<service>/`
  - `<service>.types.ts` — DTO и типы ответа/ошибок.
  - `<service>Api.ts` — чистые вызовы (без React).
  - `use<Service>*.ts` — React Query хуки (queries/mutations), используемые в `*.connected.tsx`.

## Безопасность токенов (важно)

- Access/refresh токены управляются **только** через `TokenManager` (RAM + SecureStore).
- Refresh настроен один раз на старте приложения через `tokenManager.setRefreshTokensFn(...)` (см. `wrapper/AppWrapper.tsx`).
- Запросы в сервисы:
  - публичные — через `createPublicAxiosClient()`;
  - защищённые — через `createAuthenticatedAxiosClient()`; при 401 клиент делает refresh (single-flight внутри `TokenManager`) и повторяет запрос один раз.

## Как добавить новый сервис

1) Создать папку `api/<service>/` и файл DTO `api/<service>/<service>.types.ts`.\n
2) Создать `api/<service>/<service>Api.ts` и использовать один из axios-клиентов.\n
3) Создать хуки `api/<service>/use<Service>*.ts` на React Query.\n
4) Вызывать хуки **только** в connected-слое экрана и передавать во view готовые `vm/handlers`.

