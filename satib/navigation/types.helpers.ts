import type { AppStackParamList } from './types';

export type RoutesWithoutParams = {
  [K in keyof AppStackParamList]: undefined extends AppStackParamList[K] ? K : never;
}[keyof AppStackParamList];

