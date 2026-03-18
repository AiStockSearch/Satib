# Architecture Decisions for ESLint/Prettier/TypeScript Setup

**Decision Date**: 2026-03-18  
**Feature**: Production-ready linting, formatting, and type-checking pipeline  
**Status**: ✅ Finalized (no outstanding TBD choices)

---

## ADR-001: ESLint 9 Flat Config Format

### Context
ESLint 9.0 introduced a breaking change: deprecated the `.eslintrc.json` format and legacy shareable configs in favor of the new "flat config" API. The project needed to decide which configuration format to adopt.

### Decision
**Use `eslint.config.js` with ESLint 9 flat config format** (not `.eslintrc.json`)

### Reasoning
1. **Future-proof**: Flat config is the official direction for ESLint
2. **Composability**: Objects instead of arrays allow better plugin composition
3. **TypeScript Support**: Better type safety and IDE autocomplete
4. **Team Standard**: Aligns with modern JavaScript tooling ecosystem
5. **No Legacy Burden**: Avoid maintaining deprecated patterns

### Implementation Details
- Flat config uses `export default [config1, config2, ...]` array
- Plugins defined as objects: `{ react, 'react-native': reactNative, '@typescript-eslint': tseslint.plugin }`
- Ignores patterns: `{ ignores: ['node_modules', '.expo', 'dist', 'build'] }`
- Overrides for rule customization per file type

### Trade-offs
| Aspect | Benefit | Cost |
|--------|---------|------|
| **Future-proof** | Aligns with ESLint roadmap | Requires migration learning curve |
| **Composability** | Easier to extend/layer configs | More verbose than JSON |
| **Documentation** | Flat config better documented | Less Stack Overflow examples |

### Reference
[ESLint Flat Config Documentation](https://eslint.org/docs/latest/use/configure/configuration-files-new)

---

## ADR-002: React Native StyleSheet Pattern

### Context
React Native linting rules prohibit inline StyleSheet object creation for performance reasons. However, dynamic styles (conditional opacity, colors based on state) cannot be precomputed in `StyleSheet.create()`. The project needed to decide how to handle static vs. dynamic styles.

### Decision
**Extract static styles to `StyleSheet.create()`, use helper functions for dynamic styles**

### Implementation Pattern

**Static Styles** (in StyleSheet.create()):
```javascript
const styles = StyleSheet.create({
  headerRightButton: { marginRight: 15 },
  spacerText: { fontFamily: 'SpaceMono' },
});
```

**Dynamic Styles** (with helper function):
```javascript
const getHeaderIconStyle = (pressed: boolean) => ({
  opacity: pressed ? 0.5 : 1,
});
// Usage: <Component style={getHeaderIconStyle(isPressedIn)} />
```

### Reasoning
1. **Performance**: Static styles computed once, cached by React Native
2. **ESLint Compliance**: Satisfies React Native linting rules
3. **Maintainability**: Clear separation of static vs. dynamic
4. **Readability**: Intent is obvious: static in StyleSheet, dynamic in helpers

### Trade-offs
| Aspect | Benefit | Cost |
|--------|---------|------|
| **Performance** | Optimized for React Native | Extra function calls per render |
| **Compliance** | Passes all ESLint rules | Slightly more boilerplate |
| **Scalability** | Easy to understand pattern | Multiple helper functions if many dynamics |

### Impact
- 3 files modified to extract static styles
- 1 new dynamic helper function created (`getHeaderIconStyle`)
- 0 performance regressions (helpers are lightweight)

---

## ADR-003: Expo Font Loading Constraint (require() for .ttf)

### Context
Expo bundles font files (.ttf) and requires `require()` statements to load them at build time. However, `require()` is typically forbidden in modern JavaScript/TypeScript projects. The project needed to decide how to handle this Expo-specific constraint while maintaining linting standards.

### Decision
**Allow `require()` for Expo font loading via inline `eslint-disable` comments with explicit documentation**

### Implementation Pattern

```javascript
// eslint-disable-next-line @typescript-eslint/no-require-imports
SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
```

### Reasoning
1. **Necessity**: Expo build system requires `require()` at compile time
2. **Explicitness**: Comment makes constraint visible to future maintainers
3. **Scope**: Disable only the specific line, not entire file
4. **Documentation**: Explains why the exception exists

### Trade-offs
| Aspect | Benefit | Cost |
|--------|---------|------|
| **Pattern Clarity** | Rule violation is explicit and documented | Not a "clean" solution |
| **Maintainability** | Future devs understand the constraint | Could be cleaner with build-time solution |
| **Scope** | Only affects necessary lines | Doesn't eliminate the rule violation |

### Alternative Considered
- **Create a separate config file just for fonts**: More complex, harder to maintain
- **Disable rule project-wide**: Loses type safety for legitimate issues
- **Use Expo's font loader API**: Not available in all Expo SDK versions

### Chosen Approach Reasoning
Inline disable with comment is best balance between Expo compatibility and code safety.

### Impact
- 1 file (app/_layout.tsx) contains this pattern
- Clearly marked for future developers
- No build-time issues or warnings

---

## Decision Matrix

| Decision | Format | Plugins | Styles | Font Loading | Status |
|----------|--------|---------|--------|--------------|--------|
| ESLint 9 | ✅ Flat config | ✅ Objects (not arrays) | — | — | ✅ Final |
| StyleSheet | — | — | ✅ Static in create() + helpers for dynamic | — | ✅ Final |
| Font Loading | — | — | — | ✅ require() + inline disable | ✅ Final |

All architectural decisions are **finalized** with no outstanding TBD choices.

---

## Related Context

**Feature**: ESLint/Prettier/TypeScript Configuration  
**RFC Reference**: `../rfc.md`  
**Implementation Status**: ✅ All ADRs implemented and validated  
**Git Commits**: 
- `8552cfa` — config(eslint/prettier/ts): setup linting, formatting, and type-checking
- `b7145bf` — docs(workflow): optimize for LOCAL development, GitHub Issues as future option

**Next Review**: Can be reopened if new constraints emerge (e.g., Expo SDK updates, team feedback)

---

**Created**: 2026-03-18  
**By**: GitHub Copilot (Claude Haiku 4.5)  
**Status**: ✅ Complete and archived
