export type CrashlyticsAttributes = Record<string, string>;

export type CrashlyticsUser = {
  id: string;
};

type CrashlyticsBackend = {
  crashlytics: () => {
    isCrashlyticsCollectionEnabled: boolean;
    setCrashlyticsCollectionEnabled: (enabled: boolean) => Promise<void>;
    log: (message: string) => void;
    recordError: (error: Error, jsErrorName?: string) => void;
    setUserId: (userId: string) => Promise<void>;
    setAttributes: (attributes: CrashlyticsAttributes) => Promise<void>;
  };
};

function tryRequireCrashlytics(): CrashlyticsBackend | null {
  // RNFirebase is native-only; keep runtime safe for web/Jest/preview tooling.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const req = typeof require === 'function' ? require : null;
  if (!req) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return req('@react-native-firebase/crashlytics') as CrashlyticsBackend;
  } catch {
    return null;
  }
}

export type CrashlyticsClient = {
  isAvailable: () => boolean;
  setEnabled: (enabled: boolean) => Promise<void>;
  log: (message: string) => void;
  recordError: (error: unknown, context?: { name?: string; attributes?: CrashlyticsAttributes }) => void;
  setUser: (user: CrashlyticsUser | null) => Promise<void>;
  setAttributes: (attributes: CrashlyticsAttributes) => Promise<void>;
};

export const crashlytics: CrashlyticsClient = {
  isAvailable: () => tryRequireCrashlytics() != null,

  setEnabled: async (enabled: boolean) => {
    const mod = tryRequireCrashlytics();
    if (!mod) return;
    await mod.crashlytics().setCrashlyticsCollectionEnabled(enabled);
  },

  log: (message: string) => {
    const mod = tryRequireCrashlytics();
    if (!mod) return;
    mod.crashlytics().log(message);
  },

  recordError: (error: unknown, context) => {
    const mod = tryRequireCrashlytics();
    if (!mod) return;

    const err = error instanceof Error ? error : new Error(typeof error === 'string' ? error : 'Unknown error');
    const name = context?.name?.trim();

    void (async () => {
      if (context?.attributes && Object.keys(context.attributes).length > 0) {
        await mod.crashlytics().setAttributes(context.attributes);
      }
      mod.crashlytics().recordError(err, name && name.length > 0 ? name : undefined);
    })();
  },

  setUser: async (user) => {
    const mod = tryRequireCrashlytics();
    if (!mod) return;
    await mod.crashlytics().setUserId(user?.id ?? '');
  },

  setAttributes: async (attributes) => {
    const mod = tryRequireCrashlytics();
    if (!mod) return;
    await mod.crashlytics().setAttributes(attributes);
  },
};

