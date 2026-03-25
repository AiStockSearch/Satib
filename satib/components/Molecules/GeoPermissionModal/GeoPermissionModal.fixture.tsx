import React, { useState } from 'react';

import { GeoPermissionModal } from './GeoPermissionModal';

function Wrapper({ loading = false }: { loading?: boolean }) {
  const [isLoading, setIsLoading] = useState(loading);

  return (
    <GeoPermissionModal
      visible
      title='Разрешить геолокацию?'
      description='Мы используем геолокацию, чтобы сразу подобрать страну и город.'
      primaryLabel='Разрешить'
      secondaryLabel='Не сейчас'
      loading={isLoading}
      onAllow={() => setIsLoading(true)}
      onSkip={() => undefined}
      onClose={() => undefined}
      testIDPrefix='cosmos-geo-permission'
    />
  );
}

export default {
  Default: () => <Wrapper />,
  Loading: () => <Wrapper loading />,
};

