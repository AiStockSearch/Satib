import type {
  VerifySessionMeStatus,
  VerifySessionResult,
  VerifySessionState,
} from '@/core/auth/verifySession.types';

type VerifySessionDeps = {
  refreshAccessToken: () => Promise<string>;
  getMeStatus: () => Promise<VerifySessionMeStatus>;
  isTransientError?: (error: unknown) => boolean;
};

function getErrorCode(error: unknown): string {
  if (!error || typeof error !== 'object' || !('code' in error)) return '';
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : '';
}

function isTransientNetworkError(error: unknown): boolean {
  const code = getErrorCode(error);
  return code === 'ECONNABORTED' || code === 'ERR_NETWORK' || code === 'ETIMEDOUT';
}

function toBlockedOrTransientResult(
  state: VerifySessionState,
  reason: VerifySessionResult['reason']
): VerifySessionResult {
  return { state, reason };
}

export function createVerifySession(deps: VerifySessionDeps): () => Promise<VerifySessionResult> {
  let inFlight: Promise<VerifySessionResult> | null = null;

  const isTransientError = deps.isTransientError ?? isTransientNetworkError;

  return async () => {
    if (inFlight) return inFlight;

    inFlight = (async () => {
      try {
        await deps.refreshAccessToken();
      } catch (error) {
        if (isTransientError(error)) {
          return toBlockedOrTransientResult('transient_failure', 'refresh_transient');
        }

        return toBlockedOrTransientResult('blocked_or_revoked', 'refresh_terminal');
      }

      try {
        const meStatus = await deps.getMeStatus();
        if (meStatus.state === 'blocked_or_revoked') {
          return toBlockedOrTransientResult('blocked_or_revoked', 'me_blocked');
        }
        return toBlockedOrTransientResult('valid', 'me_valid');
      } catch (error) {
        if (isTransientError(error)) {
          return toBlockedOrTransientResult('transient_failure', 'me_transient');
        }

        return toBlockedOrTransientResult('blocked_or_revoked', 'me_terminal_error');
      }
    })().finally(() => {
      inFlight = null;
    });

    return inFlight;
  };
}
