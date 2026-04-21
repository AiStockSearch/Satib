import { APP_ROUTER } from '@/constants/ROUTER';

export type RouteAccessPolicy = 'public' | 'auth_route';
export type ActionAccessPolicy = 'public_action' | 'auth_action';

export const REVIEWS_ACTIONS = {
  CreateReview: 'reviews:create',
  ReplyToReview: 'reviews:reply',
  ReportReview: 'reviews:report',
  EditReview: 'reviews:edit',
  DeleteReview: 'reviews:delete',
} as const;

export type AccessActionId = (typeof REVIEWS_ACTIONS)[keyof typeof REVIEWS_ACTIONS];

const PUBLIC_ROUTES = new Set<string>([
  APP_ROUTER.Home,
  APP_ROUTER.Details,
  APP_ROUTER.Reviews,
]);

const AUTH_ROUTES = new Set<string>([
  APP_ROUTER.Favorites,
  APP_ROUTER.CreateListing,
  APP_ROUTER.Chats,
  APP_ROUTER.Profile,
  APP_ROUTER.Notifications,
]);

const AUTH_ACTIONS = new Set<AccessActionId>(Object.values(REVIEWS_ACTIONS));

export function getRouteAccessPolicy(routeName: string): RouteAccessPolicy {
  if (PUBLIC_ROUTES.has(routeName)) return 'public';
  if (AUTH_ROUTES.has(routeName)) return 'auth_route';
  return 'public';
}

export function getActionAccessPolicy(actionId: AccessActionId): ActionAccessPolicy {
  return AUTH_ACTIONS.has(actionId) ? 'auth_action' : 'public_action';
}

