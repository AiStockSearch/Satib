import { pureTransition } from '@/xstate/pureTransition';
import type { MachineSnapshot } from '@/xstate/types';

import {
  createHomeSearchUiSchema,
  homeSearchUiSnapshot,
  type HomeSearchUiMachineContext,
  type HomeSearchUiMachineEvent,
  type HomeSearchUiPhase,
} from '../homeSearchUi.schema';

describe('homeSearchUi schema + pureTransition', () => {
  const schema = createHomeSearchUiSchema();

  function transition(
    snap: MachineSnapshot<HomeSearchUiPhase, HomeSearchUiMachineContext>,
    event: HomeSearchUiMachineEvent,
  ) {
    return pureTransition<HomeSearchUiPhase, HomeSearchUiMachineEvent, HomeSearchUiMachineContext>(
      schema,
      snap,
      event,
      undefined,
    );
  }

  it('initial + COMMIT_TEXT_SEARCH → pending и hasSubmittedNonEmptyQuery', () => {
    const next = transition(homeSearchUiSnapshot('initial'), 'COMMIT_TEXT_SEARCH');
    expect(next?.state).toBe('pending');
    expect(next?.context.hasSubmittedNonEmptyQuery).toBe(true);
  });

  it('initial + COMMIT_STRUCTURAL_ONLY → pending без принудительного hasSubmittedNonEmptyQuery', () => {
    const next = transition(homeSearchUiSnapshot('initial'), 'COMMIT_STRUCTURAL_ONLY');
    expect(next?.state).toBe('pending');
    expect(next?.context.hasSubmittedNonEmptyQuery).toBe(false);
  });

  it('pending + ADS_SESSION_READY → ready', () => {
    const next = transition(homeSearchUiSnapshot('pending'), 'ADS_SESSION_READY');
    expect(next?.state).toBe('ready');
  });

  it('ready + ADS_REFRESH_STARTED → pending', () => {
    const next = transition(homeSearchUiSnapshot('ready'), 'ADS_REFRESH_STARTED');
    expect(next?.state).toBe('pending');
  });

  it('ready + ADS_SESSION_READY остаётся ready (идемпотентное устойчивое состояние)', () => {
    const next = transition(homeSearchUiSnapshot('ready'), 'ADS_SESSION_READY');
    expect(next?.state).toBe('ready');
  });

  it('ready + COMMIT_TEXT_SEARCH → pending', () => {
    const next = transition(
      homeSearchUiSnapshot('ready', { hasSubmittedNonEmptyQuery: true }),
      'COMMIT_TEXT_SEARCH',
    );
    expect(next?.state).toBe('pending');
    expect(next?.context.hasSubmittedNonEmptyQuery).toBe(true);
  });

  it('RESET_SCREEN сбрасывает контекст и возвращает в initial', () => {
    const next = transition(
      homeSearchUiSnapshot('ready', { sortModalOpen: true, hasSubmittedNonEmptyQuery: true }),
      'RESET_SCREEN',
    );
    expect(next?.state).toBe('initial');
    expect(next?.context.sortModalOpen).toBe(false);
    expect(next?.context.hasSubmittedNonEmptyQuery).toBe(false);
  });

  it('OPEN_SORT_MODAL не меняет фазу (initial остаётся initial)', () => {
    const next = transition(homeSearchUiSnapshot('initial'), 'OPEN_SORT_MODAL');
    expect(next?.state).toBe('initial');
    expect(next?.context.sortModalOpen).toBe(true);
  });

  it('OPEN_SORT_MODAL на pending сохраняет pending', () => {
    const next = transition(homeSearchUiSnapshot('pending'), 'OPEN_SORT_MODAL');
    expect(next?.state).toBe('pending');
    expect(next?.context.sortModalOpen).toBe(true);
  });

  it('PICK_SORT_APPLIED закрывает модалку на ready', () => {
    const next = transition(
      homeSearchUiSnapshot('ready', { sortModalOpen: true }),
      'PICK_SORT_APPLIED',
    );
    expect(next?.state).toBe('ready');
    expect(next?.context.sortModalOpen).toBe(false);
  });

  it('initial не обрабатывает ADS_SESSION_READY (null)', () => {
    expect(transition(homeSearchUiSnapshot('initial'), 'ADS_SESSION_READY')).toBeNull();
  });

  it('initial не обрабатывает ADS_REFRESH_STARTED (null)', () => {
    expect(transition(homeSearchUiSnapshot('initial'), 'ADS_REFRESH_STARTED')).toBeNull();
  });

  it('pending + ADS_REFRESH_STARTED остаётся pending', () => {
    const next = transition(homeSearchUiSnapshot('pending'), 'ADS_REFRESH_STARTED');
    expect(next?.state).toBe('pending');
  });
});
