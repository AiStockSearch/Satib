import React from 'react';

import type { ListingWizardStepIndex } from '@/features/listing-wizard';

import { CatalogSelectWizard } from '../components/CatalogSelectWizardView';
import { MapsSelectWizard } from '../components/MapsSelectWizard';
import { CharacteriscticWizard } from '../components/CharacteriscticWizard';
import { MediaDocumentsWizard } from '../components/MediaDocumentsWizard';
import { DescriptionWizard } from '../components/DescriptionWizard';
import { PriceContactsWizard } from '../components/PriceContactsWizard';
import { ContactsWizard } from '../components/ContactsWizard';
import { ListingPreviewWizard } from '../components/ListingPreviewWizard';
import type { CreateListingWizardStepProps } from '../CreateListing.types';

export function renderCreateListingStep(
  idx: ListingWizardStepIndex,
  stepProps: CreateListingWizardStepProps,
) {
  switch (idx) {
    case 0:
      return <CatalogSelectWizard {...stepProps.step0} />;
    case 1:
      return <MapsSelectWizard {...stepProps.step1} />;
    case 2:
      return <CharacteriscticWizard {...stepProps.step2} />;
    case 3:
      return <MediaDocumentsWizard {...stepProps.step3} />;
    case 4:
      return <DescriptionWizard {...stepProps.step4} />;
    case 5:
      return <PriceContactsWizard {...stepProps.step5} />;
    case 6:
      return <ContactsWizard {...stepProps.step6} />;
    case 7:
      return <ListingPreviewWizard {...stepProps.step7} />;
  }
  return null;
}

