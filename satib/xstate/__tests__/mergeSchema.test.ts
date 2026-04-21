import { mergeStateMachineSchema } from '../mergeSchema';
import type { StateMachineSchema } from '../types';

describe('mergeStateMachineSchema', () => {
  type S = 'idle' | 'done';
  type E = 'FINISH';

  const base: StateMachineSchema<S, E> = {
    id: 'flow',
    initialState: 'idle',
    metadata: { v: 1 },
    states: {
      idle: {
        meta: { title: 'Start' },
        on: {
          FINISH: { target: 'done', assign: { step: 1 } },
        },
      },
      done: { meta: { title: 'End' } },
    },
  };

  it('merges metadata and deep-merges transition for same event', () => {
    const merged = mergeStateMachineSchema(base, {
      metadata: { region: 'eu' },
      states: {
        idle: {
          on: {
            FINISH: { target: 'done', assign: { step: 2 } },
          },
        },
      },
    });
    expect(merged.metadata).toEqual({ v: 1, region: 'eu' });
    expect(merged.states.idle.on?.FINISH?.assign).toEqual({ step: 2 });
    expect(merged.states.idle.on?.FINISH?.target).toBe('done');
  });
});
