import type {
  GuardRegistry,
  MachineSnapshot,
  PureTransitionResult,
  StateMachineSchema,
} from './types';

function shallowMergeContext<C extends Record<string, unknown>>(
  base: C,
  patch: Record<string, unknown> | undefined,
): C {
  if (patch == null || Object.keys(patch).length === 0) {
    return base;
  }
  return { ...base, ...patch } as C;
}

/**
 * Pure transition: previous snapshot + event → next state id, next context (assign), action keys.
 * Does not invoke guards/actions — only evaluates guard registry when a guard key is present.
 */
export function pureTransition<
  S extends string,
  E extends string,
  C extends Record<string, unknown>,
  A extends string = string,
>(
  schema: StateMachineSchema<S, E, A>,
  snapshot: MachineSnapshot<S, C>,
  event: E,
  guards: GuardRegistry<S, E, C> | undefined,
): PureTransitionResult<S, C, A> | null {
  const node = schema.states[snapshot.state];
  if (!node?.on) {
    return null;
  }
  const transition = node.on[event];
  if (!transition) {
    return null;
  }

  if (transition.guard != null && transition.guard.length > 0) {
    const guardFn = guards?.[transition.guard];
    if (guardFn == null) {
      throw new Error(`[xstate] Missing guard "${transition.guard}" for schema "${schema.id}"`);
    }
    if (!guardFn(snapshot, event)) {
      return null;
    }
  }

  const nextContext = shallowMergeContext(snapshot.context, transition.assign);
  const nextState = transition.target;

  if (!schema.states[nextState]) {
    throw new Error(`[xstate] Unknown target state "${nextState}" in schema "${schema.id}"`);
  }

  return {
    state: nextState,
    context: nextContext,
    actions: transition.actions ?? [],
  };
}
