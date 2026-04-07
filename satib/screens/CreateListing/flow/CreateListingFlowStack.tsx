import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';

import { useListingWizard } from '@/features/listing-wizard';
import { WizardStep0Connected } from '../steps/WizardStep0';
import { WizardStep1Connected } from '../steps/WizardStep1';
import { WizardStep2Connected } from '../steps/WizardStep2';
import { WizardStep3Connected } from '../steps/WizardStep3';
import { WizardStep4Connected } from '../steps/WizardStep4';
import { WizardStep5Connected } from '../steps/WizardStep5';
import { WizardStep6Connected } from '../steps/WizardStep6';
import { WizardStep7Connected } from '../steps/WizardStep7';
import { CreateListingFlowProvider, useCreateListingPublish } from './CreateListingFlowProvider';
import type { CreateListingFlowParamList } from './CreateListingFlowParamList';
import { CreateListingWizardVmProvider } from './CreateListingWizardVmContext';

const Stack = createNativeStackNavigator<CreateListingFlowParamList>();

function CreateListingFlowCleanupGate() {
  const { dispatch: wizardDispatch } = useListingWizard();
  const { dispatch: publishDispatch } = useCreateListingPublish();

  useEffect(() => {
    return () => {
      wizardDispatch({ type: 'WIZARD_RESET' });
      publishDispatch({ type: 'PUBLISH_RESET' });
    };
  }, [publishDispatch, wizardDispatch]);

  return null;
}

export function CreateListingFlowStack() {
  return (
    <CreateListingFlowProvider>
      <CreateListingFlowCleanupGate />
      <CreateListingWizardVmProvider>
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='CreateListingStep0'>
          <Stack.Screen name='CreateListingStep0' component={WizardStep0Connected} />
          <Stack.Screen name='CreateListingStep1' component={WizardStep1Connected} />
          <Stack.Screen name='CreateListingStep2' component={WizardStep2Connected} />
          <Stack.Screen name='CreateListingStep3' component={WizardStep3Connected} />
          <Stack.Screen name='CreateListingStep4' component={WizardStep4Connected} />
          <Stack.Screen name='CreateListingStep5' component={WizardStep5Connected} />
          <Stack.Screen name='CreateListingStep6' component={WizardStep6Connected} />
          <Stack.Screen name='CreateListingStep7' component={WizardStep7Connected} />
        </Stack.Navigator>
      </CreateListingWizardVmProvider>
    </CreateListingFlowProvider>
  );
}

