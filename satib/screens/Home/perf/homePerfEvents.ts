export type HomePerfScenario = 'cold_entry' | 're_entry' | 'load_more';

export type HomePerfBuildType = 'debug' | 'release';

export type HomePerfDeviceClass =
  | 'ios_sim'
  | 'android_emulator'
  | 'android_device'
  | 'ios_device';

export type HomePerfNetworkProfile =
  | 'wifi'
  | 'throttled_3g'
  | 'offline_recovery';

export type HomePerfEventName =
  | 'home.perf.mount_start'
  | 'home.perf.first_block_ready'
  | 'home.perf.recommendations_append_start'
  | 'home.perf.recommendations_append_done'
  | 'home.perf.refetch_start'
  | 'home.perf.refetch_done'
  | 'home.perf.screen_settled';

type BuildHomePerfEventInput = {
  event: HomePerfEventName;
  scenario: HomePerfScenario;
  runId: string;
  sessionId: string;
  deviceClass: HomePerfDeviceClass;
  buildType: HomePerfBuildType;
  networkProfile: HomePerfNetworkProfile;
  durationMs: number;
};

export type HomePerfEvent = BuildHomePerfEventInput & {
  screen: 'Home';
  timestamp: string;
};

function sanitizeDuration(durationMs: number): number {
  if (!Number.isFinite(durationMs) || durationMs < 0) {
    throw new RangeError('home perf durationMs must be a finite non-negative number');
  }
  return durationMs;
}

export function buildHomePerfEvent(input: BuildHomePerfEventInput): HomePerfEvent {
  return {
    ...input,
    durationMs: sanitizeDuration(input.durationMs),
    screen: 'Home' as const,
    timestamp: new Date().toISOString(),
  };
}
