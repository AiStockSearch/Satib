import type { StateMachineSchema, StateNodeConfig } from './types';

function mergeNode<S extends string, E extends string, A extends string>(
  base: StateNodeConfig<S, E, A>,
  override: StateNodeConfig<S, E, A> | undefined,
): StateNodeConfig<S, E, A> {
  if (override == null) {
    return base;
  }
  const mergedOn: Partial<NonNullable<StateNodeConfig<S, E, A>['on']>> = { ...(base.on ?? {}) };
  if (override.on) {
    for (const key of Object.keys(override.on) as E[]) {
      const o = override.on[key];
      const b = mergedOn[key];
      mergedOn[key] = o != null && b != null ? { ...b, ...o } : (o ?? b);
    }
  }
  return {
    ...base,
    ...override,
    meta: override.meta != null ? { ...base.meta, ...override.meta } : base.meta,
    on: mergedOn,
  };
}

/**
 * Deep-merge two schemas: same `id` and `initialState` are taken from `base` unless overridden.
 * `states` are merged per state id; transition entries for the same event are shallow-merged (override wins per field).
 */
export function mergeStateMachineSchema<S extends string, E extends string, A extends string = string>(
  base: StateMachineSchema<S, E, A>,
  override: Partial<Omit<StateMachineSchema<S, E, A>, 'states'>> & {
    states?: Partial<Record<S, StateNodeConfig<S, E, A>>>;
  },
): StateMachineSchema<S, E, A> {
  const mergedStates = { ...base.states } as Record<S, StateNodeConfig<S, E, A>>;
  if (override.states) {
    for (const sid of Object.keys(override.states) as S[]) {
      const o = override.states[sid];
      if (o == null) continue;
      const b = mergedStates[sid];
      mergedStates[sid] = b != null ? mergeNode(b, o) : o;
    }
  }

  return {
    ...base,
    ...override,
    id: override.id ?? base.id,
    initialState: override.initialState ?? base.initialState,
    context:
      override.context != null || base.context != null
        ? { ...(base.context ?? {}), ...(override.context ?? {}) }
        : undefined,
    metadata:
      override.metadata != null || base.metadata != null
        ? { ...(base.metadata ?? {}), ...(override.metadata ?? {}) }
        : undefined,
    states: mergedStates,
  };
}
