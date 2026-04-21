/**
 * JSON-friendly state machine schema (XState-like naming; no dependency on npm `xstate`).
 * Executable guards/actions are resolved at runtime via registries passed to the engine.
 */

export type StateNodeConfig<
  TStateId extends string,
  TEvent extends string,
  TActionName extends string = string,
> = {
  /** Per-state UI: titles, button visibility, testIDs, theme tokens */
  meta?: Record<string, unknown>;
  on?: Partial<
    Record<
      TEvent,
      {
        target: TStateId;
        /** Shallow merge into context (pure, deterministic) */
        assign?: Record<string, unknown>;
        actions?: ReadonlyArray<TActionName>;
        guard?: TActionName;
      }
    >
  >;
};

export type StateMachineSchema<
  TStateId extends string,
  TEvent extends string,
  TActionName extends string = string,
> = {
  id: string;
  initialState: TStateId;
  /** Default context merged under constructor-provided context */
  context?: Record<string, unknown>;
  states: Record<TStateId, StateNodeConfig<TStateId, TEvent, TActionName>>;
  /** Schema-level metadata: version, feature flags, region, etc. */
  metadata?: Record<string, unknown>;
};

export type MachineSnapshot<TStateId extends string, TContext extends Record<string, unknown>> = {
  state: TStateId;
  context: TContext;
};

export type GuardFn<TStateId extends string, TEvent extends string, TContext extends Record<string, unknown>> = (
  snapshot: MachineSnapshot<TStateId, TContext>,
  event: TEvent,
) => boolean;

export type GuardRegistry<
  TStateId extends string,
  TEvent extends string,
  TContext extends Record<string, unknown>,
> = Record<string, GuardFn<TStateId, TEvent, TContext>>;

export type ActionFn<TStateId extends string, TEvent extends string, TContext extends Record<string, unknown>> = (
  args: ActionArgs<TStateId, TEvent, TContext>,
) => void | Promise<void>;

export type ActionArgs<TStateId extends string, TEvent extends string, TContext extends Record<string, unknown>> = {
  snapshot: MachineSnapshot<TStateId, TContext>;
  event: TEvent;
  from: TStateId;
  to: TStateId;
};

export type ActionRegistry<
  TStateId extends string,
  TEvent extends string,
  TContext extends Record<string, unknown>,
> = Record<string, ActionFn<TStateId, TEvent, TContext>>;

export type PureTransitionResult<
  TStateId extends string,
  TContext extends Record<string, unknown>,
  TActionName extends string = string,
> = {
  state: TStateId;
  context: TContext;
  actions: ReadonlyArray<TActionName>;
};
