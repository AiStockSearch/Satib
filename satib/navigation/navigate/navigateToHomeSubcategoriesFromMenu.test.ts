import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import { navigateToHomeSubcategoriesFromMenu } from './navigateToHomeSubcategoriesFromMenu';

const mockDispatch = jest.fn();
const mockIsReady = jest.fn();

jest.mock('./navigationRef', () => ({
  rootNavigationRef: {
    dispatch: (...args: unknown[]) => mockDispatch(...args),
    isReady: () => mockIsReady(),
  },
}));

describe('navigateToHomeSubcategoriesFromMenu', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('dispatches nested navigate to HomeSubcategories when ref is ready', () => {
    mockIsReady.mockReturnValue(true);

    navigateToHomeSubcategoriesFromMenu({
      categoryId: 'cat-42',
      title: 'Детские товары',
    });

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith(
      CommonActions.navigate('App', {
        screen: APP_ROUTER.Home,
        params: {
          screen: APP_ROUTER.HomeSubcategories,
          params: { categoryId: 'cat-42', title: 'Детские товары' },
        },
      })
    );
  });

  it('does not dispatch when navigation is not ready', () => {
    mockIsReady.mockReturnValue(false);

    navigateToHomeSubcategoriesFromMenu({ categoryId: 'x', title: 'y' });

    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('does not dispatch when categoryId is empty', () => {
    mockIsReady.mockReturnValue(true);

    navigateToHomeSubcategoriesFromMenu({ categoryId: '', title: 'y' });

    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
