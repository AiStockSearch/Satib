import { createProfileLogoutHandler } from '../createProfileLogoutHandler';

function flushMicrotasks() {
  return new Promise<void>((resolve) => {
    setImmediate(() => resolve());
  });
}

describe('createProfileLogoutHandler', () => {
  it('bearer: calls logoutRemote and clears tokens', async () => {
    const hideLogoutModal = jest.fn();
    const signOut = jest.fn();
    const logoutRemote = jest.fn(async () => {});
    const shouldClearTokens = jest.fn(async () => true);
    const clearTokens = jest.fn(async () => {});

    const onConfirm = createProfileLogoutHandler({
      hideLogoutModal,
      signOut,
      logoutRemote,
      shouldClearTokens,
      clearTokens,
    });

    onConfirm();
    expect(hideLogoutModal).toHaveBeenCalledTimes(1);
    expect(signOut).toHaveBeenCalledTimes(1);

    await flushMicrotasks();
    await flushMicrotasks();

    expect(logoutRemote).toHaveBeenCalledTimes(1);
    expect(shouldClearTokens).toHaveBeenCalledTimes(1);
    expect(clearTokens).toHaveBeenCalledTimes(1);
  });

  it('bearer: clears tokens even if logoutRemote fails', async () => {
    const hideLogoutModal = jest.fn();
    const signOut = jest.fn();
    const logoutRemote = jest.fn(async () => {
      throw new Error('network');
    });
    const shouldClearTokens = jest.fn(async () => true);
    const clearTokens = jest.fn(async () => {});

    const onConfirm = createProfileLogoutHandler({
      hideLogoutModal,
      signOut,
      logoutRemote,
      shouldClearTokens,
      clearTokens,
    });

    onConfirm();

    await flushMicrotasks();
    await flushMicrotasks();

    expect(logoutRemote).toHaveBeenCalledTimes(1);
    expect(shouldClearTokens).toHaveBeenCalledTimes(1);
    expect(clearTokens).toHaveBeenCalledTimes(1);
  });

  it('invokes onLocalSignOut after signOut', () => {
    const onLocalSignOut = jest.fn();
    const onConfirm = createProfileLogoutHandler({
      hideLogoutModal: jest.fn(),
      signOut: jest.fn(),
      onLocalSignOut,
      logoutRemote: jest.fn(async () => {}),
      shouldClearTokens: jest.fn(async () => false),
      clearTokens: jest.fn(async () => {}),
    });
    onConfirm();
    expect(onLocalSignOut).toHaveBeenCalledTimes(1);
  });

  it('cookie: does not clear tokens', async () => {
    const hideLogoutModal = jest.fn();
    const signOut = jest.fn();
    const logoutRemote = jest.fn(async () => {});
    const shouldClearTokens = jest.fn(async () => false);
    const clearTokens = jest.fn(async () => {});

    const onConfirm = createProfileLogoutHandler({
      hideLogoutModal,
      signOut,
      logoutRemote,
      shouldClearTokens,
      clearTokens,
    });

    onConfirm();

    await flushMicrotasks();
    await flushMicrotasks();

    expect(logoutRemote).toHaveBeenCalledTimes(1);
    expect(clearTokens).toHaveBeenCalledTimes(0);
  });
});

