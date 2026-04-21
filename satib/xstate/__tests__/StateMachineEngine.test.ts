import { StateMachineEngine } from '../StateMachineEngine';
import type { StateMachineSchema } from '../types';

type Ctx = Record<string, unknown> & { n: number };

describe('StateMachineEngine', () => {
  type S = 'idle' | 'busy' | 'ok' | 'err';
  type E = 'START' | 'SUCCESS' | 'FAIL' | 'RESET';

  const schema: StateMachineSchema<S, E, 'logStart' | 'logEnd'> = {
    id: 'publish',
    initialState: 'idle',
    states: {
      idle: {
        on: {
          START: { target: 'busy', actions: ['logStart'] },
        },
      },
      busy: {
        on: {
          SUCCESS: { target: 'ok', actions: ['logEnd'] },
          FAIL: { target: 'err' },
        },
      },
      ok: {},
      err: {
        on: {
          RESET: { target: 'idle' },
        },
      },
    },
  };

  it('runs action registry after transition', () => {
    const logStart = jest.fn();
    const logEnd = jest.fn();
    const engine = new StateMachineEngine(schema, {} as Record<string, unknown>, {
      actions: {
        logStart: () => {
          logStart();
        },
        logEnd: () => {
          logEnd();
        },
      },
    });

    engine.send('START');
    expect(engine.getSnapshot().state).toBe('busy');
    expect(logStart).toHaveBeenCalledTimes(1);

    engine.send('SUCCESS');
    expect(engine.getSnapshot().state).toBe('ok');
    expect(logEnd).toHaveBeenCalledTimes(1);
  });

  it('notifies subscribers on send', () => {
    const engine = new StateMachineEngine(schema, {} as Record<string, unknown>);
    const sub = jest.fn();
    engine.subscribe(sub);
    engine.send('START');
    expect(sub).toHaveBeenCalled();
  });

  it('throws when action name is missing from registry', () => {
    const engine = new StateMachineEngine(schema, {} as Record<string, unknown>, { actions: {} });
    expect(() => engine.send('START')).toThrow(/Missing action/);
  });

  it('mergeContext updates context without changing state', () => {
    const schema2: StateMachineSchema<S, E> = {
      id: 'ctx',
      initialState: 'idle',
      states: {
        idle: { on: { START: { target: 'busy' } } },
        busy: {},
        ok: {},
        err: {},
      },
    };
    const engine = new StateMachineEngine<S, E, Ctx>(schema2, { n: 0 });
    engine.send('START');
    expect(engine.getSnapshot().state).toBe('busy');
    engine.mergeContext({ n: 1 });
    expect(engine.getSnapshot().state).toBe('busy');
    expect(engine.getSnapshot().context.n).toBe(1);
  });
});
