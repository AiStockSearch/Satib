import { act, renderHook } from '@testing-library/react-native';

import type { StateMachineSchema } from '../../types';
import { useMachine } from '../useMachine';

describe('useMachine', () => {
  type S = 'a' | 'b';
  type E = 'NEXT';

  const schema: StateMachineSchema<S, E> = {
    id: 'test',
    initialState: 'a',
    states: {
      a: {
        on: { NEXT: { target: 'b' } },
      },
      b: {},
    },
  };

  it('updates snapshot when send is called', () => {
    const { result } = renderHook(() =>
      useMachine(schema, { initialContext: {} as Record<string, unknown> }),
    );

    expect(result.current.snapshot.state).toBe('a');
    act(() => {
      result.current.send('NEXT');
    });
    expect(result.current.snapshot.state).toBe('b');
  });

  it('reads latest guard closure when send is called again', () => {
    const allow = { current: false };
    const schemaWithGuard: StateMachineSchema<S, E> = {
      ...schema,
      states: {
        a: {
          on: { NEXT: { target: 'b', guard: 'g' } },
        },
        b: {},
      },
    };
    const guards = {
      g: () => allow.current,
    };

    const { result } = renderHook(() =>
      useMachine(schemaWithGuard, {
        initialContext: {} as Record<string, unknown>,
        guards,
      }),
    );

    act(() => {
      result.current.send('NEXT');
    });
    expect(result.current.snapshot.state).toBe('a');

    allow.current = true;
    act(() => {
      result.current.send('NEXT');
    });
    expect(result.current.snapshot.state).toBe('b');
  });
});
