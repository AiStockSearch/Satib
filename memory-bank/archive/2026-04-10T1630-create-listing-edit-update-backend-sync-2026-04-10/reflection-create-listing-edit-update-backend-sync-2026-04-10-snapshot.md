# Reflection — `create-listing-edit-update-backend-sync-2026-04-10`

**Date:** 2026-04-10  
**Level:** 2 (client-first + docs)  
**Status:** Complete (reflect)

## Summary

Закрыт v1 **Option 1** из R&D: после успешного `retryFailed` (дозагрузка медиа) вызывается тот же persist-контур, что и в `publish`, с **`fullUploadedById`** = merge существующих upload + результата retry; введён общий **`runPersistTail`** для DRY; при ошибке persist нет ложного **`PUBLISH_SUCCESS`**. Добавлен handoff по семантике пустого **`photoOrder`** при PATCH.

## What went well

- Повторное использование `runListingAdPersistPhase` устраняет класс багов «UI success без POST/PATCH».
- Jest на `usePublishListing` с моками фиксирует: 0× persist при partial fail до retry, 1× после успешного retry, отсутствие success при persist failed.

## Challenges

- Merge **`uploadedById`** должен совпадать с тем, что делает reducer **`PUBLISH_MERGE_UPLOAD_RESULTS`**, иначе race до следующего рендера — решено локальным вычислением `fullUploadedById` в `retryFailed`.

## Lessons learned

- Любой параллельный путь завершения publish (не только «happy publish») должен проходить через одну и ту же «хвостовую» фазу persist, если медиа — лишь префикс pipeline.

## Process / technical improvements

- Handoff-абзац для бэкенда по **`photoOrder`** при пустом списке снижает неопределённость «сохранилось ли удаление всех фото».

## Business insight

Пользователь после «повторить загрузку» получает реальное сохранение объявления на сервере, а не только локальный успех медиа.

## New ideas & opportunities

- **Backlog (из R&D):** `getAdDetails` перед edit/republish (**CL-US-B1** / MA-RP); расширение country/market; отдельный toast для update; контракт ответа PATCH (**Option 3**).

## Risks & vulnerabilities

- Остающиеся зоны B–F из R&D (cityName, KZ market, видео в PATCH, одинаковый toast create/update) — не в v1; риск восприятия «не сохранилось» до закрытия follow-up.

## Document links

- **ADR:** `memory-bank/decisions/adr-20260410-create-listing-publish-retry-persist-tail.md`
- **R&D:** `memory-bank/creative/rnd-create-listing-edit-update-backend-sync-2026-04-10.md`
- **Handoff:** `memory-bank/backend-handoff-ads-patch-photo-order-2026-04-10.md`
- **Код:** `satib/screens/CreateListing/hooks/usePublishListing.ts`, `satib/screens/CreateListing/__tests__/usePublishListing.test.tsx`

## Next steps

- `/archive` опционально; follow-up микротаски из § Follow-up в `tasks.md`; при изменении API — обновить handoff/OpenAPI.
