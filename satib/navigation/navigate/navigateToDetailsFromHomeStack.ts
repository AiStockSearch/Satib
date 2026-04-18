import { APP_ROUTER } from '@/constants/ROUTER';
import type { RootStackParamList } from '@/navigation/types';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';

export type NavigateToDetailsFromHomeStackParams = {
  itemId: string;
  title?: string;
  mapPickerBrowseResult?: {
    lat: number;
    lng: number;
    address: string;
  };
};

/**
 * Переход из nested Home stack на Details уровня App stack.
 * Нужен чтобы не смешивать HomeStack navigation type с AppStack route keys.
 */
export function navigateToDetailsFromHomeStack(params: NavigateToDetailsFromHomeStackParams): void {
  if (!rootNavigationRef.isReady()) return;

  const appParams: RootStackParamList['App'] = {
    screen: APP_ROUTER.Details,
    params,
  };

  rootNavigationRef.navigate('App', appParams);
}
