/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { PaidServicesPromotionView } from './PaidServicesPromotion.screen';
import { makePaidServicesPromotionViewPropsFixture } from './__tests__/fixtures/makePaidServicesPromotionViewPropsFixture';

const baseProps = makePaidServicesPromotionViewPropsFixture();

export default {
  DefaultReady: () => <PaidServicesPromotionView {...baseProps} />,
  CannotProceed: () => <PaidServicesPromotionView {...baseProps} canProceed={false} />,
  TopDaysModalOpen: () => (
    <PaidServicesPromotionView {...baseProps} isTopDaysModalVisible selectedTopDays={7} topDaysValueLabel='7 дней' />
  ),
  PreviewModeDesktop: () => <PaidServicesPromotionView {...baseProps} previewMode='desktop' />,
  PreviewModeMobile: () => <PaidServicesPromotionView {...baseProps} previewMode='mobile' />,
  PreviewModeReels: () => <PaidServicesPromotionView {...baseProps} previewMode='reels' />,
};
