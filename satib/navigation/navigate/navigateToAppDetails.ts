import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import type { AppStackParamList } from '../types';

export type NavigateToAppDetailsParams = AppStackParamList['Details'];

export function navigateToAppDetails(
  navigation: NavigationProp<AppStackParamList>,
  params: NavigateToAppDetailsParams
): void {
  navigation.navigate(APP_ROUTER.Details, params);
}

