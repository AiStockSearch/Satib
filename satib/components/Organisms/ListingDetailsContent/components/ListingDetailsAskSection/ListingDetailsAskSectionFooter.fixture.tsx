import React from 'react';

import { ListingDetailsAskSectionFooter } from './ListingDetailsAskSectionFooter';
import { ListingDetailsAskFixtureShell } from './listingDetailsAskFixtureShell';

function DefaultFixture() {
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskSectionFooter
        listingMetaLine='№ 12345 • 4 апреля 2026 • 42 просмотра'
        leaveReviewLabel='Оставить отзыв'
        onPressLeaveReview={() => undefined}
      />
    </ListingDetailsAskFixtureShell>
  );
}

export default {
  Default: DefaultFixture,
};
