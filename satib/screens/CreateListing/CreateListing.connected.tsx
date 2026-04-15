import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { ListingWizardState } from '@/features/listing-wizard';
import type { AppStackParamList } from '@/navigation/types';

import { ListingWizardCategoryPickersProvider } from '@/components/Organisms/ListingWizardCategoryPickers';
import { CreateListingView } from './CreateListing.screen';
import type { CreateListingFlowMode } from './flow/CreateListingFlowProvider';
import { useCreateListingWizardVm } from './flow/CreateListingWizardVmContext';
import { CreateListingProviders } from './flow/CreateListingProviders';

type Props = NativeStackScreenProps<AppStackParamList, 'CreateListing'>;

export type CreateListingConnectedProps = Props & {
  /** Только для Jest / replay. */
  testInitialState?: ListingWizardState;
};

function CreateListingWizardInner() {
  const { categoryPickerSlotProps, viewProps } = useCreateListingWizardVm();
  return (
    <ListingWizardCategoryPickersProvider {...categoryPickerSlotProps}>
      <CreateListingView {...viewProps} />
    </ListingWizardCategoryPickersProvider>
  );
}

export function CreateListingConnected({ testInitialState, ...props }: CreateListingConnectedProps) {
  const p = props.route.params;
  const flowMode: CreateListingFlowMode =
    p?.flowMode === 'republish' ? 'republish' : p?.flowMode === 'edit' ? 'edit' : 'create';
  const sourceAdId = typeof p?.sourceAdId === 'string' ? p.sourceAdId : null;

  return (
    <CreateListingProviders initialWizardState={testInitialState} flowMode={flowMode} sourceAdId={sourceAdId}>
      <CreateListingWizardInner />
    </CreateListingProviders>
  );
}
