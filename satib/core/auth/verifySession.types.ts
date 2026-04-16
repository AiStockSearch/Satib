export type VerifySessionState = 'valid' | 'blocked_or_revoked' | 'transient_failure';

export type VerifySessionReason =
  | 'me_valid'
  | 'me_blocked'
  | 'refresh_transient'
  | 'refresh_terminal'
  | 'me_transient'
  | 'me_terminal_error';

export type VerifySessionResult = {
  state: VerifySessionState;
  reason: VerifySessionReason;
};

export type VerifySessionMeStatus = {
  state: Extract<VerifySessionState, 'valid' | 'blocked_or_revoked'>;
};
