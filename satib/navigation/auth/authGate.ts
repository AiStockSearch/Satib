import type { AccessActionId } from './accessPolicy';
import { getActionAccessPolicy, getRouteAccessPolicy } from './accessPolicy';

type AuthGateDeps = {
  isSignedIn: boolean;
  navigateToAuth: () => void;
};

export function createAuthGate({ isSignedIn, navigateToAuth }: AuthGateDeps) {
  const redirectToAuth = () => {
    navigateToAuth();
  };

  const canAccessRoute = (routeName: string) => {
    const policy = getRouteAccessPolicy(routeName);
    if (policy === 'public') return true;
    return isSignedIn;
  };

  const guardRoute = (routeName: string, onAllowed: () => void) => {
    if (canAccessRoute(routeName)) {
      onAllowed();
      return;
    }
    redirectToAuth();
  };

  const guardAction = (actionId: AccessActionId, onAllowed: () => void) => {
    const policy = getActionAccessPolicy(actionId);
    if (policy === 'public_action' || isSignedIn) {
      onAllowed();
      return;
    }
    redirectToAuth();
  };

  return {
    canAccessRoute,
    guardRoute,
    guardAction,
    redirectToAuth,
  };
}

