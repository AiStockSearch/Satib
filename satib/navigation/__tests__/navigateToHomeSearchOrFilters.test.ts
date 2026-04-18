import { APP_ROUTER } from '@/constants/ROUTER';

import { navigateToHomeSearchOrFilters } from '../navigate/navigateToHomeSearchOrFilters';

describe('navigateToHomeSearchOrFilters', () => {
  type NavigationArg = Parameters<typeof navigateToHomeSearchOrFilters>[0];

  it('navigates to HomeSearch by default', () => {
    const navigate = jest.fn<ReturnType<NavigationArg['navigate']>, Parameters<NavigationArg['navigate']>>();
    const navigation: NavigationArg = { navigate };

    navigateToHomeSearchOrFilters(navigation);

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith(APP_ROUTER.HomeSearch, undefined);
  });

  it('passes category context options to HomeSearch', () => {
    const navigate = jest.fn<ReturnType<NavigationArg['navigate']>, Parameters<NavigationArg['navigate']>>();
    const navigation: NavigationArg = { navigate };

    navigateToHomeSearchOrFilters(
      navigation,
      { initialCategoryId: 'cat-1', initialCategoryLabel: 'Category' }
    );

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith(APP_ROUTER.HomeSearch, {
      initialCategoryId: 'cat-1',
      initialCategoryLabel: 'Category',
    });
  });
});
