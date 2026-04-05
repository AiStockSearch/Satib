import React, { memo, type ReactElement } from 'react';

import { AdvertisementScreenView } from '@/screens/advertisement-screen/Advertisement.screen';

import { useAdvertisementScreenViewModel } from './hooks/useAdvertisementScreenViewModel';

function AdvertisementScreenInner(): ReactElement {
  const viewProps = useAdvertisementScreenViewModel();
  return <AdvertisementScreenView {...viewProps} />;
}

export default memo(AdvertisementScreenInner);
