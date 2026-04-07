import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';

import { ListingWizardProvider, type ListingWizardState } from '@/features/listing-wizard';
import type { AppStackParamList } from '@/navigation/types';

import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { CreateListingView } from './CreateListing.screen';
import { useCreateListingWizardConnector } from './hooks/useCreateListingWizardConnector';

type Props = NativeStackScreenProps<AppStackParamList, 'CreateListing'>;

export type CreateListingConnectedProps = Props & {
  /** Только для Jest / replay. */
  testInitialState?: ListingWizardState;
};

function CreateListingWizardInner(props: Props) {
  const { categoryPickerSlotProps, viewProps } = useCreateListingWizardConnector(props);
  return (
    <ListingWizardCategoryPickersProvider {...categoryPickerSlotProps}>
      <CreateListingView {...viewProps} />
    </ListingWizardCategoryPickersProvider>
  );
}

export function CreateListingConnected({ testInitialState, ...props }: CreateListingConnectedProps) {
  return (
    <ListingWizardProvider initialState={testInitialState}>
      <CreateListingWizardInner {...props} />
    </ListingWizardProvider>
  );
}
