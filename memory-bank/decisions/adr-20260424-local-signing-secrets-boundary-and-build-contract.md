# ADR-20260424 — Local signing secrets boundary and build contract

## Status

Accepted

## Context

Для mobile release нужны signing secrets, но текущий процесс может привести к случайному попаданию секретов в workspace, git или AI indexing surface.  
Проект использует Expo/EAS managed flow, где локальные и CI контуры должны быть разделены.

## Decision

Принято:

1. Хранить локальные signing secrets только в `@.securuty` (вне репозитория).
2. Использовать в проекте только pointer на local manifest (`SATIB_SIGNING_MANIFEST_PATH`), без хранения secret payload.
3. Ввести обязательный preflight chain:
   - `check-secrets-boundary`
   - `validate-signing-manifest`
   - release build wrapper
4. Разделить local и CI секретные контуры:
   - local -> `@.securuty/manifest.json`
   - CI -> EAS/CI secret manager
   - 1:1 mapping key names обязателен.

## Options Considered

1. **Secrets in repository (encrypted or plain placeholders only)**  
   + Проще локально  
   - Не соответствует требованию изоляции от AI/git surfaces

2. **Local-only boundary + CI-native secrets** (chosen)  
   + Максимальная изоляция локальных signing файлов  
   + Совместимо с EAS/CI workflows  
   - Требует явной документации mapping и preflight tooling

3. **CI-only secrets, без локального контейнера**  
   + Единая облачная точка хранения  
   - Не покрывает локальные release/diagnostics сценарии пользователя

## Consequences

### Positive

- Signing secrets не хранятся в репозитории.
- Локальные и CI потоки детерминированы и разделены.
- Снижается риск утечки путей/секретов через логи и indexers.

### Negative / Trade-offs

- Нужны дополнительные preflight scripts и test matrix.
- Появляется ответственность синхронно поддерживать local↔CI key mapping.

## References

- RFC: `memory-bank/rfc/rfc-mobile-release-fastlane-secrets-hardening-2026-04-24.md`
- R&D: `memory-bank/creative/rnd-mobile-release-local-secrets-boundary-and-ci-contract-2026-04-24.md`
