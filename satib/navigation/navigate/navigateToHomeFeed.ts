import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '../types';

type AppNavigate = NativeStackNavigationProp<AppStackParamList>['navigate'];

export function navigateToHomeFeed(appNavigate: AppNavigate): void {
  appNavigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
}

