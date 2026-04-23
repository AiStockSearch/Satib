import React, { memo } from 'react';

import { useRealtyMapController } from '@/screens/RealtyMap/hooks/useRealtyMapController';

import { RealtyMapScreen } from './RealtyMap.screen';

export const RealtyMapConnected = memo(function RealtyMapConnected() {
  const controller = useRealtyMapController();

  return <RealtyMapScreen controller={controller} />;
});
