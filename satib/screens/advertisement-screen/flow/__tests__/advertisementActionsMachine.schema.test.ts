import { StateMachineEngine } from '@/xstate';

import {
  advertisementActionsMachineSchema,
  createInitialAdvertisementActionsMachineContext,
} from '../advertisementActionsMachine.schema';

describe('advertisementActionsMachineSchema', () => {
  it('starts idle and opens listing actions', () => {
    const engine = new StateMachineEngine(
      advertisementActionsMachineSchema,
      createInitialAdvertisementActionsMachineContext(),
      {},
    );
    expect(engine.getSnapshot().state).toBe('idle');
    engine.mergeContext({ selectedAdId: 'a1' });
    engine.send('OPEN_LISTING_ACTIONS');
    expect(engine.getSnapshot().state).toBe('listingActions');
    engine.send('CLOSE_LISTING_ACTIONS');
    expect(engine.getSnapshot().state).toBe('idle');
  });

  it('clears paymentRedirectUrl on CLOSE_PAYMENT_REDIRECT', () => {
    const engine = new StateMachineEngine(
      advertisementActionsMachineSchema,
      createInitialAdvertisementActionsMachineContext(),
      {},
    );
    engine.mergeContext({ paymentRedirectUrl: 'https://pay' });
    engine.send('OPEN_PAYMENT_REDIRECT');
    expect(engine.getSnapshot().state).toBe('paymentRedirect');
    engine.send('CLOSE_PAYMENT_REDIRECT');
    expect(engine.getSnapshot().state).toBe('idle');
    expect(engine.getSnapshot().context.paymentRedirectUrl).toBeNull();
  });
});
