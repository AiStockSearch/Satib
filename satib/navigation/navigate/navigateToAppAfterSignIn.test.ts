import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import { navigateToAppAfterSignIn, resetRootToAppHome } from './navigateToAppAfterSignIn';

const mockDispatch = jest.fn();
const mockIsReady = jest.fn(() => true);

jest.mock('../addons/navigationRef', () => ({
  rootNavigationRef: {
    isReady: () => mockIsReady(),
    dispatch: (...args: unknown[]) => mockDispatch(...args),
  },
}));

describe('resetRootToAppHome / navigateToAppAfterSignIn', () => {
  beforeEach(() => {
    mockDispatch.mockClear();
    mockIsReady.mockReturnValue(true);
  });

  const expectReset = () => {
    expect(mockDispatch).toHaveBeenCalledWith(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'App',
            state: {
              index: 0,
              routes: [{ name: APP_ROUTER.Home }],
            },
          },
        ],
      })
    );
  };

  it('resetRootToAppHome dispatches reset to App Home', () => {
    resetRootToAppHome();
    expectReset();
  });

  it('navigateToAppAfterSignIn dispatches same reset', () => {
    navigateToAppAfterSignIn();
    expectReset();
  });

  it('no-op when ref not ready', () => {
    mockIsReady.mockReturnValue(false);
    resetRootToAppHome();
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
