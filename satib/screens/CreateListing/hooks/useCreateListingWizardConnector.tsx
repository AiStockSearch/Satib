import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMemo } from 'react';

import {
  mapCategoryTreeDtoToWizardNode,
  useListingWizard,
} from '@/features/listing-wizard';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { AppStackParamList } from '@/navigation/types';

import type { ListingWizardCategoryPickersProviderProps } from '@/components/Organisms/ListingWizardCategoryPickers';
import type { CreateListingViewProps } from '../CreateListing.types';
import { useListingWizardCategoriesTree, useListingWizardCategorySchema } from '../data';
import { useCreateListingFlowOptions } from '../flow/CreateListingFlowProvider';

import { useCreateListingTabsChrome } from './useCreateListingTabsChrome';
import { useCreateListingRepublishHydration } from './useCreateListingRepublishHydration';
import { useCreateListingStepValidity } from './useCreateListingStepValidity';
import { useCreateListingStepPropsVm } from './useCreateListingStepPropsVm';

type NavigationLike = Pick<NativeStackScreenProps<AppStackParamList, 'CreateListing'>['navigation'], 'goBack' | 'navigate'>;
type Props = { navigation: NavigationLike };

export type CreateListingWizardPickerSlotProps = Omit<ListingWizardCategoryPickersProviderProps, 'children'>;

export type UseCreateListingWizardConnectorResult = {
  categoryPickerSlotProps: CreateListingWizardPickerSlotProps;
  viewProps: CreateListingViewProps;
};

export function useCreateListingWizardConnector({ navigation }: Props): UseCreateListingWizardConnectorResult {
  const { state, dispatch } = useListingWizard();
  const settings = useSatibRuntimeSettings();
  const flowOpts = useCreateListingFlowOptions();
  const isHydratedFromMyAdsListItem =
    flowOpts.flowMode === 'republish' || flowOpts.flowMode === 'edit';
  const treeQuery = useListingWizardCategoriesTree(settings);

  const categoryTreeRoot = useMemo(
    () => (treeQuery.data?.root ? mapCategoryTreeDtoToWizardNode(treeQuery.data.root) : null),
    [treeQuery.data?.root],
  );

  const schemaCategoryId = state.draft.subcategoryId ?? state.draft.categoryId;
  const schemaQuery = useListingWizardCategorySchema({ categoryId: schemaCategoryId, locale: settings.locale });

  useCreateListingTabsChrome();

  useCreateListingRepublishHydration({
    enabled: isHydratedFromMyAdsListItem,
    categoryTreeRoot,
    draft: state.draft,
    dispatch,
  });

  const { isStep0Valid, isStep1Valid, isStep4Valid, isStep5Valid, isStep6Valid } = useCreateListingStepValidity({
    draft: state.draft,
    dispatch,
    categoryTreeRoot,
  });

  const { categoryPickerSlotProps, viewProps } = useCreateListingStepPropsVm({
    navigation,
    state,
    dispatch,
    categoryTreeRoot,
    treeQuery,
    schemaQuery,
    isStep0Valid,
    isStep1Valid,
    isStep4Valid,
    isStep5Valid,
    isStep6Valid,
  });

  return { categoryPickerSlotProps, viewProps };
}
