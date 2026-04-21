import { APP_ROUTER } from '@/constants/ROUTER';
import { CommonActions } from '@react-navigation/native';

import { navigateToNotifications } from './navigateToNotifications';
import { rootNavigationRef } from '../addons/navigationRef';

jest.mock('../addons/navigationRef', () => ({
  rootNavigationRef: {
    isReady: jest.fn(() => true),
    dispatch: jest.fn(),
  },
}));

jest.mock('@react-navigation/native', () => ({
  CommonActions: {
    navigate: jest.fn((name: unknown, params?: unknown) => ({ type: 'NAVIGATE', name, params })),
  },
}));

describe('navigateToNotifications', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (rootNavigationRef.isReady as jest.Mock).mockReturnValue(true);
  });

  it('navigates to notifications for signed-in user', () => {
    const navigate = jest.fn();
    navigateToNotifications({ navigate } as any, { isSignedIn: true });
    expect(navigate).toHaveBeenCalledWith(APP_ROUTER.Notifications);
    expect(rootNavigationRef.dispatch).not.toHaveBeenCalled();
  });

  it('redirects guest to Auth', () => {
    navigateToNotifications({ navigate: jest.fn() } as any, { isSignedIn: false });

    expect(CommonActions.navigate).toHaveBeenCalledWith('Auth');
    expect(rootNavigationRef.dispatch).toHaveBeenCalledWith({
      type: 'NAVIGATE',
      name: 'Auth',
      params: undefined,
    });
  });
});

