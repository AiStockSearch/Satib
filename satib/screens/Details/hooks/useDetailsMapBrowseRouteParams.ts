import React from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList, MapPickerBrowseResult } from '@/navigation/types';

type Params = {
  navigation: NativeStackNavigationProp<AppStackParamList, 'Details'>;
  routeMapPickerBrowseResult: MapPickerBrowseResult | undefined;
};

/**
 * Keeps `mapPickerBrowseResult` from the route in local state and clears the param after applying
 * (return path from CategoryFilters map browse → Details).
 */
export function useDetailsMapBrowseRouteParams({
  navigation,
  routeMapPickerBrowseResult,
}: Params): MapPickerBrowseResult | null {
  const [mapBrowseResult, setMapBrowseResult] = React.useState<MapPickerBrowseResult | null>(
    routeMapPickerBrowseResult ?? null
  );

  React.useEffect(() => {
    const incoming = routeMapPickerBrowseResult;
    if (!incoming) return;
    setMapBrowseResult(incoming);
    navigation.setParams({ mapPickerBrowseResult: undefined });
  }, [navigation, routeMapPickerBrowseResult]);

  return mapBrowseResult;
}
