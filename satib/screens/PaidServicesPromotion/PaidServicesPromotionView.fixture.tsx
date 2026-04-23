import React from 'react';

import { PaidServicesPromotionView } from './PaidServicesPromotion.screen';
import { makePaidServicesPromotionViewPropsFixture } from './__tests__/fixtures/makePaidServicesPromotionViewPropsFixture';

const base = makePaidServicesPromotionViewPropsFixture();

const fixtures = {
  DefaultReady: () => <PaidServicesPromotionView {...base} />,
  TopDaysModalOpen: () => (
    <PaidServicesPromotionView {...base} isTopDaysModalVisible selectedTopDays={7} />
  ),
  /** Превью-блок (режим desktop; Reels убран из прод-UI по CL-PUX-A7). */
  PreviewModeDesktop: () => <PaidServicesPromotionView {...base} previewMode='desktop' />,
};

export default fixtures;
