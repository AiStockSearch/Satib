import React, { useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { ListingDetailsAskCompose } from './ListingDetailsAskCompose';
import { ListingDetailsAskFixtureShell } from './listingDetailsAskFixtureShell';
import { createListingDetailsAskSectionStyles } from './ListingDetailsAskSection.styles';

function DefaultFixture() {
  const theme = useTheme<AppRestyleTheme>();
  const sectionStyles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskCompose
        questionTitle='Спросите у продавца'
        sectionTitleStyle={sectionStyles.sectionTitle}
        inputPlaceholder='Здравствуйте!'
        quickQuestions={['Актуально?', 'Можно скидку?']}
        onSubmitQuestion={() => undefined}
      />
    </ListingDetailsAskFixtureShell>
  );
}

function NoQuickQuestionsFixture() {
  const theme = useTheme<AppRestyleTheme>();
  const sectionStyles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);
  return (
    <ListingDetailsAskFixtureShell>
      <ListingDetailsAskCompose
        questionTitle='Спросите у продавца'
        sectionTitleStyle={sectionStyles.sectionTitle}
        inputPlaceholder='Напишите сообщение'
        quickQuestions={[]}
        onSubmitQuestion={() => undefined}
      />
    </ListingDetailsAskFixtureShell>
  );
}

export default {
  Default: DefaultFixture,
  NoQuickQuestions: NoQuickQuestionsFixture,
};
