import {
  buildHomePerfEvent,
  type HomePerfEventName,
} from '@/screens/Home/perf/homePerfEvents';

describe('buildHomePerfEvent', () => {
  it('accepts only known event names and injects mandatory fields', () => {
    const event: HomePerfEventName = 'home.perf.first_block_ready';

    const evt = buildHomePerfEvent({
      event,
      scenario: 'cold_entry',
      runId: 'run-1',
      sessionId: 'baseline-1',
      deviceClass: 'android_emulator',
      buildType: 'release',
      networkProfile: 'wifi',
      durationMs: 321,
    });

    expect(evt.screen).toBe('Home');
    expect(evt.event).toBe('home.perf.first_block_ready');
    expect(evt.timestamp).toMatch(/T/);
    expect(Number.isNaN(new Date(evt.timestamp).getTime())).toBe(false);
    expect(evt.durationMs).toBe(321);
  });

  it('throws for invalid durationMs values', () => {
    expect(() =>
      buildHomePerfEvent({
        event: 'home.perf.mount_start',
        scenario: 'cold_entry',
        runId: 'run-1',
        sessionId: 'baseline-1',
        deviceClass: 'android_emulator',
        buildType: 'release',
        networkProfile: 'wifi',
        durationMs: -1,
      })
    ).toThrow('home perf durationMs must be a finite non-negative number');

    expect(() =>
      buildHomePerfEvent({
        event: 'home.perf.mount_start',
        scenario: 'cold_entry',
        runId: 'run-1',
        sessionId: 'baseline-1',
        deviceClass: 'android_emulator',
        buildType: 'release',
        networkProfile: 'wifi',
        durationMs: Number.NaN,
      })
    ).toThrow('home perf durationMs must be a finite non-negative number');

    expect(() =>
      buildHomePerfEvent({
        event: 'home.perf.mount_start',
        scenario: 'cold_entry',
        runId: 'run-1',
        sessionId: 'baseline-1',
        deviceClass: 'android_emulator',
        buildType: 'release',
        networkProfile: 'wifi',
        durationMs: Number.POSITIVE_INFINITY,
      })
    ).toThrow('home perf durationMs must be a finite non-negative number');
  });

  it('rejects unknown event names at type level', () => {
    // @ts-expect-error strict event contract should reject unknown names
    const badEvent: HomePerfEventName = 'home.perf.unknown';
    expect(badEvent).toBe('home.perf.unknown');
  });
});
