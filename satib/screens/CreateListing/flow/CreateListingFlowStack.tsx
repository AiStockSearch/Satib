import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import React, { useEffect, useMemo, useRef } from 'react';
import { Alert } from 'react-native';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { clampStepIndex } from '@/features/listing-wizard/model/listingWizardState';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { AppStackParamList } from '@/navigation/types';
import { useListingWizard } from '@/features/listing-wizard';
import type { ListingWizardState } from '@/features/listing-wizard';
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

const Stack = createNativeStackNavigator<CreateListingFlowParamList>();
let cachedCreateListingDraftState: ListingWizardState | null = null;

function hasResumeDraftTrigger(state: ListingWizardState | null): boolean {
  if (!state) return false;
  const draft = state.draft;
  if (String(draft.title ?? '').trim().length > 0) return true;
  if (draft.categoryPath.length > 0) return true;
  if (draft.categoryId != null || draft.subcategoryId != null) return true;
  return false;
}

function CreateListingFlowCleanupGate({ flowMode }: { flowMode: 'create' | 'republish' | 'edit' }) {
  const { state: wizardState } = useListingWizard();
  const { dispatch: publishDispatch } = useCreateListingPublish();

  useEffect(() => {
    return () => {
      if (flowMode === 'create' && hasResumeDraftTrigger(wizardState)) {
        cachedCreateListingDraftState = wizardState;
      } else {
        cachedCreateListingDraftState = null;
      }
      publishDispatch({ type: 'PUBLISH_RESET' });
    };
  }, [flowMode, publishDispatch, wizardState]);

  return null;
}

function CreateListingDraftResumeGate({
  flowMode,
}: {
  flowMode: 'create' | 'republish' | 'edit';
}) {
  const { state, dispatch } = useListingWizard();
  const copy = useCreateListingCustomText();
  const settings = useSatibRuntimeSettings();
  const promptedRef = useRef(false);

  useEffect(() => {
    if (flowMode !== 'create') return;
    if (!cachedCreateListingDraftState) return;
    if (promptedRef.current) return;
    if (!hasResumeDraftTrigger(cachedCreateListingDraftState)) {
      cachedCreateListingDraftState = null;
      dispatch({ type: 'WIZARD_RESET', market: settings.market });
      return;
    }
    if (!hasResumeDraftTrigger(state)) return;
    promptedRef.current = true;

    Alert.alert(copy.resumeDraftDialog.title, copy.resumeDraftDialog.description, [
      {
        text: copy.resumeDraftDialog.continueLabel,
        style: 'cancel',
      },
      {
        text: copy.resumeDraftDialog.startNewLabel,
        style: 'destructive',
        onPress: () => {
          cachedCreateListingDraftState = null;
          dispatch({ type: 'WIZARD_RESET', market: settings.market });
        },
      },
    ]);
  }, [
    copy.resumeDraftDialog.continueLabel,
    copy.resumeDraftDialog.description,
    copy.resumeDraftDialog.startNewLabel,
    copy.resumeDraftDialog.title,
    dispatch,
    flowMode,
    settings.market,
    state,
  ]);

  return null;
}

function CreateListingFlowWithOptions() {

  const route = useRoute<RouteProp<AppStackParamList, 'CreateListing'>>();
  const navigation = useNavigation();
  const copy = useCreateListingCustomText();
  const settings = useSatibRuntimeSettings();

  const p = route.params;
  const flowMode: 'create' | 'republish' | 'edit' =
    p?.flowMode === 'republish' ? 'republish' : p?.flowMode === 'edit' ? 'edit' : 'create';
  const sourceAdId = typeof p?.sourceAdId === 'string' ? p.sourceAdId : null;
  const initialStep = p?.initialStep;
  const republishListItem = p?.republishListItem;

  const needsListItemHydration = flowMode === 'republish' || flowMode === 'edit';

  const initialWizardState = useMemo(() => {
    if (flowMode === 'create' && hasResumeDraftTrigger(cachedCreateListingDraftState)) {
      return cachedCreateListingDraftState;
    }
    if (flowMode === 'create') cachedCreateListingDraftState = null;
    if (!needsListItemHydration || !republishListItem || !sourceAdId) return undefined;
    const draft = hydrateListingWizardDraftFromAdListItem(republishListItem, { market: settings.market });
    const defaultStep = flowMode === 'edit' ? 0 : 7;
    const stepIndex = initialStep != null ? clampStepIndex(initialStep) : clampStepIndex(defaultStep);
    return { stepIndex, draft };
  }, [flowMode, initialStep, needsListItemHydration, republishListItem, settings.market, sourceAdId]);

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
      <CreateListingFlowCleanupGate flowMode={flowMode} />
      <CreateListingDraftResumeGate flowMode={flowMode} />
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={CREATE_LISTING_FLOW_ROUTER.Step0}>
        <Stack.Screen name={CREATE_LISTING_FLOW_ROUTER.Step0} component={WizardStep0Connected} />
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
