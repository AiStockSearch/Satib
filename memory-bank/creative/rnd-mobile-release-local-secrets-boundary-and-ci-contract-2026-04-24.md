# R&D: Mobile release local secrets boundary and CI contract

**Date:** 2026-04-24  
**Task:** `mobile-release-fastlane-secrets-hardening-2026-04-24`  
**Status:** final

## Research Question

Как организовать единое безопасное место для mobile signing secrets, чтобы секреты не попадали в git/AI surfaces, но local и CI release workflows оставались рабочими?

## Findings

1. Проект использует Expo/EAS managed flow; native signing configs не являются каноническим tracked источником.
2. `EXPO_PUBLIC_*` переменные клиент-видимые и не подходят для signing secrets.
3. Локальный path-based контракт возможен, если:
   - path не коммитится;
   - preflight валидирует schema/files;
   - логи редактируются (path redaction).
4. CI не может безопасно опираться на local filesystem path -> нужен отдельный CI secret manager contract.

## Options

### Option 1 — Local-only storage and local-only releases

- + Максимальная локальная изоляция
- - Не покрывает production CI pipeline

### Option 2 — CI-only storage (no local manifest)

- + Централизация для команды
- - Не решает локальные release/debug потребности пользователя

### Option 3 — Hybrid boundary: local secure container + CI-native secrets (chosen)

- + Изоляция локальных секретов
- + Совместимость с EAS/CI релизами
- + Четкое разделение ответсвенности local vs CI
- - Требует mapping table и дополнительной валидации tooling

## Recommendation

Выбрать **Option 3**:

- local: `@.securuty/manifest.json` + preflight guard;
- CI: EAS/CI secret manager;
- обязательная parity-схема ключей между local manifest и CI secrets.

## Risks to Address in Build

- Утечка абсолютных путей в error logs.
- Drift между local manifest полями и CI secret names.
- Непредсказуемый порядок preflight скриптов в wrapper командах.

## References

- RFC: `memory-bank/rfc/rfc-mobile-release-fastlane-secrets-hardening-2026-04-24.md`
- ADR: `memory-bank/decisions/adr-20260424-local-signing-secrets-boundary-and-build-contract.md`
