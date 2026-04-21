import { useCallback, useRef, useSyncExternalStore } from 'react';

import { StateMachineEngine } from '../StateMachineEngine';
import type {
  ActionRegistry,
  GuardRegistry,
  MachineSnapshot,
  StateMachineSchema,
} from '../types';

export type UseMachineOptions<
  S extends string,
  E extends string,
  C extends Record<string, unknown>,
> = {
  initialContext: C;
  guards?: GuardRegistry<S, E, C>;
  actions?: ActionRegistry<S, E, C>;
};

/**
 * Subscribes to {@link StateMachineEngine} with `useSyncExternalStore` for concurrent-safe reads.
 * Guards/actions refs are updated each render so callers can pass fresh closures without remounting.
 */
export function useMachine<S extends string, E extends string, C extends Record<string, unknown>>(
  schema: StateMachineSchema<S, E>,
  options: UseMachineOptions<S, E, C>,
): {
  snapshot: MachineSnapshot<S, C>;
  send: (event: E) => void;
} {
  const guardsRef = useRef(options.guards);
  guardsRef.current = options.guards;
  const actionsRef = useRef(options.actions);
  actionsRef.current = options.actions;

  const initialContextRef = useRef(options.initialContext);
  const engineRef = useRef<StateMachineEngine<S, E, C> | null>(null);
  if (engineRef.current == null) {
    engineRef.current = new StateMachineEngine(schema, initialContextRef.current, {
      get guards() {
        return guardsRef.current;
      },
      get actions() {
        return actionsRef.current;
      },
    });
  }

  const engine = engineRef.current;

  const subscribe = useCallback((onStoreChange: () => void) => engine.subscribe(onStoreChange), [engine]);
  const getSnapshot = useCallback(() => engine.getSnapshot(), [engine]);

  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const send = useCallback(
    (event: E) => {
      engine.send(event);
    },
    [engine],
  );

  return { snapshot, send };
}
