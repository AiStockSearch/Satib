---
name: satib-core-layering-refactor
description: Refactor Satib core for clean layering with public facades, runtime composition extraction, dependency injection, and safe storage boundaries. Use when reducing deep-imports, isolating runtime singletons, or improving testability in satib/core.
---

# Satib Core Layering Refactor

## Purpose
Use this skill to evolve `satib/core` into a stable architecture with explicit boundaries:
- clear public API (`core` facades) instead of deep-imports
- runtime singletons isolated from domain implementation
- React adapters thin and focused on wiring
- orchestration extracted into application runtime
- test-safe storage imports (avoid accidental `expo-secure-store` pulls)

## Triggers
Apply when user asks to:
- "почистить слоистость" / "улучшить архитектуру core"
- "убрать deep-import'ы"
- "вынести orchestration из provider/hook"
- "сделать лучше тестируемость core"
- "избавиться от runtime warning в тестах из-за SecureStore"

## Guardrails
- Keep behavior unchanged: refactor structure, not product logic.
- Do not introduce `expo-router`.
- Preserve existing auth refresh/unauthorized flow.
- Prefer additive migration (facades + import rewires) over big-bang rewrites.
- Use focused tests after each step.

## Step-by-step

### 1) Add public facades
1. Create/extend:
   - `satib/core/index.ts`
   - `satib/core/auth/index.ts`
   - `satib/core/events/index.ts`
   - `satib/core/logger/index.ts`
   - `satib/core/storage/index.ts`
2. Re-export only stable APIs needed by outer layers.

### 2) Isolate runtime singleton from domain
1. Ensure domain file (`TokenManager.ts`) exports class/factory/types only.
2. Move singleton construction into runtime file:
   - `satib/core/auth/tokenManagerRuntime.ts`
3. Re-export singleton via auth facade.

### 3) Extract orchestration into application runtime
1. Create:
   - `satib/core/application/createAppCoreRuntime.ts`
   - `satib/core/application/index.ts`
2. Move side-effect wiring there (event subscriptions, push routing, ws manager lifecycle, datastore hydration).
3. Keep `AppCoreProvider` thin: create runtime, start on mount, dispose on unmount.

### 4) Add dependency injection points
1. In runtime factory, accept optional deps:
   - logger
   - sync storage
   - datastore
   - ws manager factory
2. Keep sane defaults for production wiring.
3. Add unit test for idempotent `start()/dispose()` and injected dependencies.

### 5) Split storage exports for test-safe graph
1. Keep `core/storage/index.ts` runtime-safe (sync storage + types).
2. Add `core/storage/secure.ts` for SecureStore runtime exports.
3. Update auth runtime/domain imports to `@/core/storage/secure`.

### 6) Rewire imports to facades
1. Replace deep imports where safe:
   - `@/core/events/uiEventBus` -> `@/core/events`
   - `@/core/auth/authenticatedFetch` -> `@/core/auth`
   - `@/core/auth/authSessionRealm` -> `@/core/auth`
   - `@/core/logger/*` -> `@/core/logger`
   - `@/core/storage/*` -> `@/core/storage` (or `/secure` when runtime secure needed)
2. Keep internal module-local imports if they define private boundaries.

## Validation checklist
- `rg` shows reduced deep-import usage in app/api/screens/tests.
- Lints are clean for touched files.
- Focused tests pass:
  - `core/application/createAppCoreRuntime.test.ts`
  - `core/react/AppCoreProvider.reactors.test.tsx`
  - `wrapper/authRuntime.integration.test.tsx`
  - `core/push/PushRouter.test.ts`
  - `core/ws/WebSocketManager.test.ts`

### Flow-test coverage add-on (mandatory for auth changes)
- If touched files include `core/auth/*`, `wrapper/AppWrapper.tsx`, `navigation/RootNavigator.tsx`, or SignIn screens:
  - run and keep green:
    - `core/auth/TokenManager.test.ts`
    - `core/auth/authenticatedFetch.test.ts`
    - `wrapper/authRuntime.integration.test.tsx`
    - `screens/SignInSmsStart/SignInSmsStart.integration.test.tsx`
    - `screens/SignInSmsConfirm/SignInSmsConfirm.connected.test.tsx`
  - verify matrix:
    - token persistence + reload bootstrap
    - transient timeout does not force logout
    - terminal refresh failure forces logout
    - register/login tab autoswitch and retry-after cooldowns

## Definition of done
- `satib/core` has stable public facades.
- Runtime singleton no longer leaks from domain implementation.
- Application orchestration is separated from React provider.
- Core runtime is DI-friendly and testable.
- Storage import graph avoids accidental SecureStore initialization in unrelated tests.
