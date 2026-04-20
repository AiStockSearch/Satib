import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo } from 'react';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { clampStepIndex } from '@/features/listing-wizard/model/listingWizardState';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { AppStackParamList } from '@/navigation/types';
import { useListingWizard } from '@/features/listing-wizard';
import { WizardStep0Connected } from '../steps/WizardStep0';
import { WizardStep1Connected } from '../steps/WizardStep1';
import { WizardStep2Connected } from '../steps/WizardStep2';
import { WizardStep3Connected } from '../steps/WizardStep3';
import { WizardStep4Connected } from '../steps/WizardStep4';
import { WizardStep5Connected } from '../steps/WizardStep5';
import { WizardStep6Connected } from '../steps/WizardStep6';
import { WizardStep7Connected } from '../steps/WizardStep7';
import { hydrateListingWizardDraftFromAdListItem } from '../domain';
import { useCreateListingPublish } from './CreateListingFlowProvider';
import type { CreateListingFlowParamList } from './CreateListingFlowParamList';
import { useCreateListingCustomText } from '../hooks/useCreateListingCustomText';
import { CREATE_LISTING_FLOW_ROUTER } from './CreateListingFlowRouter';
import { CreateListingProviders } from './CreateListingProviders';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

const Stack = createNativeStackNavigator<CreateListingFlowParamList>();

function CreateListingFlowCleanupGate() {
  const { dispatch: wizardDispatch } = useListingWizard();
  const { dispatch: publishDispatch } = useCreateListingPublish();
  const settings = useSatibRuntimeSettings();

  useEffect(() => {
    return () => {
      wizardDispatch({ type: 'WIZARD_RESET', market: settings.market });
      publishDispatch({ type: 'PUBLISH_RESET' });
    };
  }, [publishDispatch, settings.market, wizardDispatch]);

  return null;
}

function CreateListingFlowWithOptions() {

  const route = useRoute<RouteProp<AppStackParamList, 'CreateListing'>>();
  const navigation = useNavigation();
  const copy = useCreateListingCustomText();
  const settings = useSatibRuntimeSettings();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();

  const p = route.params;
  const flowMode: 'create' | 'republish' | 'edit' =
    p?.flowMode === 'republish' ? 'republish' : p?.flowMode === 'edit' ? 'edit' : 'create';
  const sourceAdId = typeof p?.sourceAdId === 'string' ? p.sourceAdId : null;
  const initialStep = p?.initialStep;
  const republishListItem = p?.republishListItem;

  const needsListItemHydration = flowMode === 'republish' || flowMode === 'edit';

  const initialWizardState = useMemo(() => {
    if (!needsListItemHydration || !republishListItem || !sourceAdId) return undefined;
    const draft = hydrateListingWizardDraftFromAdListItem(republishListItem, { market: settings.market });
    const defaultStep = flowMode === 'edit' ? 0 : 7;
    const stepIndex = initialStep != null ? clampStepIndex(initialStep) : clampStepIndex(defaultStep);
    return { stepIndex, draft };
  }, [flowMode, initialStep, needsListItemHydration, republishListItem, settings.market, sourceAdId]);

  React.useEffect(() => {
    hideBottomTabs();
  }, []);

  useEffect(() => {
    if (!needsListItemHydration) return;
    if (!sourceAdId) return;
    if (republishListItem) return;
    showBriefHintToast(copy.toasts.hydrationMissingListItem);
    navigation.goBack();
  }, [needsListItemHydration, sourceAdId, republishListItem, copy.toasts.hydrationMissingListItem, navigation]);

  if (needsListItemHydration && sourceAdId && !republishListItem) {
    return null;
  }

  return (
    <CreateListingProviders initialWizardState={initialWizardState} flowMode={flowMode} sourceAdId={sourceAdId}>
      <CreateListingFlowCleanupGate />
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={CREATE_LISTING_FLOW_ROUTER.Step1}>
        {/* <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step0} component={WizardStep0Connected} /> */}
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step1} component={WizardStep1Connected} />
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step2} component={WizardStep2Connected} />
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step3} component={WizardStep3Connected} />
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step4} component={WizardStep4Connected} />
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step5} component={WizardStep5Connected} />
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step6} component={WizardStep6Connected} />
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step7} component={WizardStep7Connected} />
      </Stack.Navigator>
    </CreateListingProviders>
  );
}

export function CreateListingFlowStack() {
  return <CreateListingFlowWithOptions />;
}
