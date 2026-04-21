import { APP_ROUTER } from '@/constants/ROUTER';

import { REVIEWS_ACTIONS } from '../accessPolicy';
import { createAuthGate } from '../authGate';

describe('authGate', () => {
  it('allows public route', () => {
    const onAllowed = jest.fn();
    const navigateToAuth = jest.fn();
    const gate = createAuthGate({ isSignedIn: false, navigateToAuth });

    gate.guardRoute(APP_ROUTER.Home, onAllowed);

    expect(onAllowed).toHaveBeenCalledTimes(1);
    expect(navigateToAuth).not.toHaveBeenCalled();
  });

  it('redirects guest on auth-required route', () => {
    const onAllowed = jest.fn();
    const navigateToAuth = jest.fn();
    const gate = createAuthGate({ isSignedIn: false, navigateToAuth });

    gate.guardRoute(APP_ROUTER.Favorites, onAllowed);

    expect(onAllowed).not.toHaveBeenCalled();
    expect(navigateToAuth).toHaveBeenCalledTimes(1);
  });

  it('redirects guest on auth-required action', () => {
    const onAllowed = jest.fn();
    const navigateToAuth = jest.fn();
    const gate = createAuthGate({ isSignedIn: false, navigateToAuth });

    gate.guardAction(REVIEWS_ACTIONS.CreateReview, onAllowed);

    expect(onAllowed).not.toHaveBeenCalled();
    expect(navigateToAuth).toHaveBeenCalledTimes(1);
  });

  it('allows signed-in user on auth-required route and action', () => {
    const onAllowedRoute = jest.fn();
    const onAllowedAction = jest.fn();
    const navigateToAuth = jest.fn();
    const gate = createAuthGate({ isSignedIn: true, navigateToAuth });

    gate.guardRoute(APP_ROUTER.Favorites, onAllowedRoute);
    gate.guardAction(REVIEWS_ACTIONS.DeleteReview, onAllowedAction);

    expect(onAllowedRoute).toHaveBeenCalledTimes(1);
    expect(onAllowedAction).toHaveBeenCalledTimes(1);
    expect(navigateToAuth).not.toHaveBeenCalled();
  });
});

