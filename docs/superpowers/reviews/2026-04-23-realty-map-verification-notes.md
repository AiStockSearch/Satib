# Realty Map Verification Notes

Date: 2026-04-23
Scope: Task 9 from `docs/superpowers/plans/2026-04-23-realty-map-dynamic-markers-implementation-plan.md`

## Commands and outcomes

1) Targeted Realty Map test suite

Command:
`pnpm --dir satib test satib/api/ads/adsApi.map.test.ts satib/screens/RealtyMap/domain/__tests__/mapViewportGuards.test.ts satib/screens/RealtyMap/domain/__tests__/markerDatasetSemantics.test.ts satib/screens/RealtyMap/data/__tests__/useMapMarkersQuery.test.tsx satib/screens/RealtyMap/hooks/__tests__/useRealtyMapController.test.tsx satib/screens/RealtyMap/components/__tests__/RealtyMapControls.test.tsx satib/screens/RealtyMap/components/__tests__/RealtyMarkerAndCluster.test.tsx satib/screens/RealtyMap/__tests__/RealtyMap.integration.test.tsx -i`

Result: PASS
- Test Suites: 8 passed, 8 total
- Tests: 35 passed, 35 total
- Notes: Jest output contains non-blocking `act(...)` warnings from React Query hook test logs.

2) Lint command from implementation plan (as written)

Command:
`pnpm --dir satib eslint satib/screens/RealtyMap satib/api/ads --ext .ts,.tsx`

Result: FAIL
- Error: `ERR_PNPM_RECURSIVE_EXEC_FIRST_FAIL Command "satib" not found`
- Environment note: in this workspace, direct `pnpm --dir satib eslint ...` is not executable as-is.

3) Lint retry via pnpm exec (first attempt)

Command:
`pnpm --dir satib exec eslint satib/screens/RealtyMap satib/api/ads --ext .ts,.tsx`

Result: FAIL
- Error: `No files matching the pattern "satib/screens/RealtyMap" were found.`
- Environment note: when using `--dir satib`, paths must be relative to `satib/`.

4) Lint retry via pnpm exec (correct relative paths)

Command:
`pnpm --dir satib exec eslint screens/RealtyMap api/ads --ext .ts,.tsx`

Result: FAIL
- ESLint finished with existing issues in scanned areas:
  - 556 problems total
  - 197 errors
  - 359 warnings
- Environment note: lint command runs successfully with this form, but codebase currently has unresolved lint/prettier/style-rule issues in map/api files.

5) Post-doc smoke test (integration)

Command:
`pnpm --dir satib test satib/screens/RealtyMap/__tests__/RealtyMap.integration.test.tsx -i`

Result: PASS

## Behavior drift check

- No behavior drift requiring spec changes was identified during Task 9 verification.
- `docs/superpowers/specs/2026-04-23-realty-map-dynamic-markers-caching-design.md` was not modified.
