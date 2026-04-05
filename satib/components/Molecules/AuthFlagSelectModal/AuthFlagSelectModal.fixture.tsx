import React, { useState } from 'react';

import { AuthFlagSelectModal, AUTH_COUNTRY_OPTIONS } from './AuthFlagSelectModal';
import type { AuthCountryOption } from './AuthFlagSelectModal.types';

function Wrapper({ initialSelectedId }: { initialSelectedId: AuthCountryOption['id'] }) {
  const [selectedId, setSelectedId] = useState<AuthCountryOption['id']>(initialSelectedId);

  return (
    <AuthFlagSelectModal
      visible
      selectedId={selectedId}
      onClose={() => undefined}
      onSelect={(opt) => setSelectedId(opt.id)}
      testIDPrefix='cosmos-auth-flag-modal'
    />
  );
}

export default {
  Default: () => <Wrapper initialSelectedId={AUTH_COUNTRY_OPTIONS[0]?.id ?? 'uz'} />,
  SelectedRU: () => <Wrapper initialSelectedId='ru' />,
};

