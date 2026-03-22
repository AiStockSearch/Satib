/** Стабильные id для RNTL / Maestro при `mode='search'` + уведомление справа. */
export const APP_HEADER_SEARCH_TEST_IDS = {
  root: 'app-header-search-root',
  searchInput: 'app-header-search-input',
  searchMenu: 'app-header-search-menu',
  actionNotifications: 'app-header-action-notifications',
} as const;

/** `variant='listing'` + назад + центр заголовка + два экшена (карточка / детали). */
export const APP_HEADER_LISTING_DETAIL_TEST_IDS = {
  root: 'app-header-listing-detail-root',
  actionShare: 'app-header-action-share',
  actionFavorite: 'app-header-action-favorite',
} as const;
