export type ProfileLogoutDeps = {
  hideLogoutModal: () => void;
  signOut: () => void;
  logoutRemote: () => Promise<void>;
  shouldClearTokens: () => Promise<boolean>;
  clearTokens: () => Promise<void>;
};

export function createProfileLogoutHandler(deps: ProfileLogoutDeps) {
  return function onConfirmLogout() {
    deps.hideLogoutModal();
    deps.signOut();

    void (async () => {
      try {
        await deps.logoutRemote();
      } catch {
        // Remote logout is best-effort; token clearing still follows shouldClearTokens in finally.
      } finally {
        const shouldClear = await deps.shouldClearTokens();
        if (shouldClear) {
          await deps.clearTokens();
        }
      }
    })();
  };
}

