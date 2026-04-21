import { APP_ROUTER } from '@/constants/ROUTER';

import { getActionAccessPolicy, getRouteAccessPolicy, REVIEWS_ACTIONS } from '../accessPolicy';

describe('accessPolicy', () => {
  it('marks guest-public routes correctly', () => {
    expect(getRouteAccessPolicy(APP_ROUTER.Home)).toBe('public');
    expect(getRouteAccessPolicy(APP_ROUTER.Details)).toBe('public');
    expect(getRouteAccessPolicy(APP_ROUTER.Reviews)).toBe('public');
  });

  it('marks auth-required routes correctly', () => {
    expect(getRouteAccessPolicy(APP_ROUTER.Favorites)).toBe('auth_route');
    expect(getRouteAccessPolicy(APP_ROUTER.CreateListing)).toBe('auth_route');
    expect(getRouteAccessPolicy(APP_ROUTER.Chats)).toBe('auth_route');
    expect(getRouteAccessPolicy(APP_ROUTER.Profile)).toBe('auth_route');
    expect(getRouteAccessPolicy(APP_ROUTER.Notifications)).toBe('auth_route');
  });

  it('marks reviews actions as auth-required', () => {
    expect(getActionAccessPolicy(REVIEWS_ACTIONS.CreateReview)).toBe('auth_action');
    expect(getActionAccessPolicy(REVIEWS_ACTIONS.ReplyToReview)).toBe('auth_action');
    expect(getActionAccessPolicy(REVIEWS_ACTIONS.ReportReview)).toBe('auth_action');
    expect(getActionAccessPolicy(REVIEWS_ACTIONS.EditReview)).toBe('auth_action');
    expect(getActionAccessPolicy(REVIEWS_ACTIONS.DeleteReview)).toBe('auth_action');
  });
});

