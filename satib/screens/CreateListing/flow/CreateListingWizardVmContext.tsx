import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { createContext, useContext } from 'react';

import { useCreateListingWizardConnector } from '../hooks/useCreateListingWizardConnector';
import type { AppStackParamList } from '@/navigation/types';

type CreateListingWizardVm = ReturnType<typeof useCreateListingWizardConnector>;

const CreateListingWizardVmContext = createContext<CreateListingWizardVm | null>(null);

export function useCreateListingWizardVm(): CreateListingWizardVm {
  const ctx = useContext(CreateListingWizardVmContext);
  if (!ctx) {
    throw new Error('useCreateListingWizardVm must be used within CreateListingWizardVmProvider');
  }
  return ctx;
}

export function CreateListingWizardVmProvider({ children }: { children: React.ReactNode }) {
  // Provider is outside Stack.Navigator; it must not rely on nested-stack navigation.
  // Connector uses only a narrow navigation contract; using parent navigation is acceptable here.
  const parentNavigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const vm = useCreateListingWizardConnector({
    navigation: {
      goBack: parentNavigation.goBack,
      navigate: parentNavigation.navigate,
    },
  });
  return <CreateListingWizardVmContext.Provider value={vm}>{children}</CreateListingWizardVmContext.Provider>;
}

