import { APP_ROUTER } from '@/constants/ROUTER';
import { rootNavigationRef } from './navigationRef';

export function getActiveAppTabFromRootState(): 'Home' | 'Favorites' | 'Chats' | 'Profile' {
  if (!rootNavigationRef.isReady()) return APP_ROUTER.Home;
  const rootState = rootNavigationRef.getRootState();
  const appRoute = rootState.routes.find((r) => r.name === 'App');
  const nestedState = appRoute?.state as { index?: number; routes?: Array<{ name: string; }>; } |
    undefined;
  const nestedActive = nestedState?.routes?.[nestedState.index ?? 0]?.name;
  return nestedActive === 'Favorites' || nestedActive === 'Chats' || nestedActive === 'Profile'
    ? nestedActive
    : APP_ROUTER.Home;
}
