# Auth and Registration Test Plan

## Goal

Provide release-level confidence for authentication and registration flows:
- SMS login start/confirm.
- SMS registration start/confirm.
- Token persistence and cold-start bootstrap.
- Refresh behavior for transient and terminal failures.

## Scope

- `core/auth` (`TokenManager`, `authenticatedFetch`).
- Auth screens (`SignInSmsStart`, `SignInSmsConfirm`).
- Runtime bootstrap (`AppWrapper` auth runtime integration).
- SecureStore token persistence keys (`carelink.secure.*`).

## Required automated coverage

### Unit

- `TokenManager`
  - hydrate from storage with valid token pair.
  - hydrate retry on transient read failures.
  - restore `authSessionRealm` (`site` / `admin`).
  - single-flight refresh for parallel callers.
  - transient refresh error does not clear tokens.
  - terminal refresh error clears tokens and triggers unauthorized callback once.
- `authenticatedFetch`
  - adds bearer token to auth requests.
  - one refresh + one retry on first 401.
  - no infinite retry on repeated 401.
  - returns original 401 when refresh fails.

### Integration

- `authRuntime.integration`
  - refresh-fail from request path leads to sign-out via unauthorized event.
  - transient refresh fail keeps signed-in state.
  - cold start with stored tokens signs user in.
  - cold start without token signs out.
  - cold start survives transient SecureStore read failure (retry path).

### Screen-level

- `SignInSmsStart.integration`
  - incomplete phone cannot submit.
  - country code selection affects final phone.
  - register tab uses register mutation and route mode.
  - cooldown lock and retry-after behavior.
  - auto-switch login <-> register scenarios.
- `SignInSmsConfirm.connected`
  - resend timer lock/unlock.
  - retry-after on resend limit.
  - incomplete code blocks submit.
  - invalid code shows inline error and clears code.
  - register mode uses register-confirm mutation.

## Manual smoke checklist (release)

- Login via SMS and reach main app.
- Reload app -> session restored, app stays authorized.
- Simulate unstable network during bootstrap -> no forced sign-out if token exists.
- Logout -> token keys removed and app goes to auth.
- Registration flow (new phone) -> confirm code -> authorized state.
- Existing phone in registration mode -> clear fallback to login flow.

## Commands

Run targeted auth suite:

`pnpm test -- core/auth/TokenManager.test.ts --runInBand`

`pnpm test -- core/auth/authenticatedFetch.test.ts --runInBand`

`pnpm test -- wrapper/authRuntime.integration.test.tsx --runInBand`

`pnpm test -- screens/SignInSmsStart/SignInSmsStart.integration.test.tsx --runInBand`

`pnpm test -- screens/SignInSmsConfirm/SignInSmsConfirm.connected.test.tsx --runInBand`

Optional full project run:

`pnpm test`

## Exit criteria

- All required tests pass locally and in CI.
- No auth bootstrap regressions on reload/cold start.
- No SecureStore key format errors in runtime logs.
- Manual smoke checklist completed.
