import { pureTransition } from './pureTransition';
import type {
  ActionRegistry,
  GuardRegistry,
  MachineSnapshot,
  StateMachineSchema,
} from './types';

export type StateMachineEngineOptions<
  S extends string,
  E extends string,
  C extends Record<string, unknown>,
> = {
  guards?: GuardRegistry<S, E, C>;
  actions?: ActionRegistry<S, E, C>;
};

/**
 * UI-agnostic interpreter: `send` applies pure transition, then runs transition actions (side effects).
 */
export class StateMachineEngine<
  S extends string,
  E extends string,
  C extends Record<string, unknown>,
  A extends string = string,
> {
  private snapshot: MachineSnapshot<S, C>;
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly schema: StateMachineSchema<S, E, A>,
    initialContext: C,
    private readonly options: StateMachineEngineOptions<S, E, C> = {},
  ) {
    const merged = {
      ...(schema.context ?? {}),
      ...initialContext,
    } as C;
    this.snapshot = { state: schema.initialState, context: merged };
  }

  getSnapshot(): MachineSnapshot<S, C> {
    return this.snapshot;
  }

  /**
   * Shallow-merge into context without changing the current state (e.g. upload progress maps while staying in `uploading`).
   */
  mergeContext(partial: Partial<C>): void {
    this.snapshot = {
      state: this.snapshot.state,
      context: { ...this.snapshot.context, ...partial } as C,
    };
    this.emit();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  send(event: E): void {
    const from = this.snapshot.state;
    const result = pureTransition(this.schema, this.snapshot, event, this.options.guards);
    if (result == null) {
      return;
    }

    this.snapshot = { state: result.state, context: result.context };
    this.emit();

    const { actions: registry } = this.options;
    if (!registry || result.actions.length === 0) {
      return;
    }

    const to = result.state;
    for (const name of result.actions) {
      const fn = registry[name];
      if (fn == null) {
        throw new Error(`[xstate] Missing action "${name}" for schema "${this.schema.id}"`);
      }
      void Promise.resolve(
        fn({
          snapshot: this.snapshot,
          event,
          from,
          to,
        }),
      );
    }
  }

  private emit(): void {
    for (const l of this.listeners) {
      l();
    }
  }
}
