import { pureTransition } from '../pureTransition';
import type { MachineSnapshot, StateMachineSchema } from '../types';

type Door = 'closed' | 'open';
type Ev = 'OPEN' | 'CLOSE';

describe('pureTransition', () => {
  const schema = {
    id: 'door',
    initialState: 'closed' as Door,
    states: {
      closed: {
        on: {
          OPEN: { target: 'open' as Door },
        },
      },
      open: {
        on: {
          CLOSE: { target: 'closed' as Door },
        },
      },
    },
  } satisfies StateMachineSchema<Door, Ev>;

  it('returns next state for a valid transition', () => {
    const snap = { state: 'closed' as const, context: {} as Record<string, unknown> };
    const next = pureTransition<Door, Ev, Record<string, unknown>>(schema, snap, 'OPEN', undefined);
    expect(next).not.toBeNull();
    expect(next?.state).toBe('open');
  });

  it('returns null when event is not handled in current state', () => {
    const snap = { state: 'closed' as const, context: {} as Record<string, unknown> };
    expect(pureTransition<Door, Ev, Record<string, unknown>>(schema, snap, 'CLOSE', undefined)).toBeNull();
  });

  it('applies assign as shallow merge', () => {
    const withAssign: StateMachineSchema<'a' | 'b', 'NEXT'> = {
      id: 'assign',
      initialState: 'a',
      states: {
        a: {
          on: {
            NEXT: { target: 'b', assign: { count: 2 } },
          },
        },
        b: {},
      },
    };
    const snap = { state: 'a' as const, context: { count: 0, name: 'x' } as Record<string, unknown> };
    const next = pureTransition<'a' | 'b', 'NEXT', Record<string, unknown>>(withAssign, snap, 'NEXT', undefined);
    expect(next?.context).toEqual({ count: 2, name: 'x' });
  });

  it('blocks transition when guard returns false', () => {
    const schema2: StateMachineSchema<'a' | 'b', 'NEXT'> = {
      id: 'g',
      initialState: 'a',
      states: {
        a: {
          on: {
            NEXT: { target: 'b', guard: 'canProceed' },
          },
        },
        b: {},
      },
    };
    const snap = { state: 'a' as const, context: { ok: false } as Record<string, unknown> };
    const guards = {
      canProceed: (s: MachineSnapshot<'a' | 'b', Record<string, unknown>>, _e: 'NEXT') =>
        Boolean(s.context.ok),
    };
    expect(pureTransition<'a' | 'b', 'NEXT', Record<string, unknown>>(schema2, snap, 'NEXT', guards)).toBeNull();
    const snap2 = { ...snap, context: { ok: true } };
    expect(
      pureTransition<'a' | 'b', 'NEXT', Record<string, unknown>>(schema2, snap2, 'NEXT', guards)?.state,
    ).toBe('b');
  });

  it('throws when guard key is missing from registry', () => {
    const schema2: StateMachineSchema<'a' | 'b', 'NEXT'> = {
      id: 'g',
      initialState: 'a',
      states: {
        a: {
          on: {
            NEXT: { target: 'b', guard: 'missing' },
          },
        },
        b: {},
      },
    };
    const snap = { state: 'a' as const, context: {} as Record<string, unknown> };
    expect(() =>
      pureTransition<'a' | 'b', 'NEXT', Record<string, unknown>>(schema2, snap, 'NEXT', {}),
    ).toThrow(/Missing guard/);
  });
});
