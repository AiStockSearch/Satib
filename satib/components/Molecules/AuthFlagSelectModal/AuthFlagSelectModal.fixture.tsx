import React, { useState } from 'react';

import { AuthFlagSelectModal, AUTH_COUNTRY_OPTIONS } from './AuthFlagSelectModal';
import type { AuthCountryId } from './AuthFlagSelectModal.types';

function Wrapper({ initialSelectedId }: { initialSelectedId: AuthCountryId }) {
  const [selectedId, setSelectedId] = useState<AuthCountryId>(initialSelectedId);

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

