import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PaidServicesFlowProvider } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { AppRestyleProvider } from '@/theme';

import { PaidServicesPromotionScreen } from '../../PaidServicesPromotion.connected';

export function renderPaidServicesPromotionIntegration() {
  return render(
    <LinguiProvider>
      <AppRestyleProvider forcedScheme='light'>
        <PaidServicesFlowProvider>
          <PaidServicesPromotionScreen />
        </PaidServicesFlowProvider>
      </AppRestyleProvider>
    </LinguiProvider>,
  );
}
