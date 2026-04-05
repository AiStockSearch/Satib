/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { HomeSubcategoriesCarouselDots } from './HomeSubcategoriesCarouselDots';

export default {
  ManyPages: () => <HomeSubcategoriesCarouselDots pagesCount={12} activePage={5} testIdPrefix='cosmos-carousel' />,
  FewPages: () => <HomeSubcategoriesCarouselDots pagesCount={3} activePage={0} testIdPrefix='cosmos-carousel' />,
};
