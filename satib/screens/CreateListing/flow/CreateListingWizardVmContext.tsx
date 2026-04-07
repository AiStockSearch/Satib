import { useNavigation } from '@react-navigation/native';
import React, { createContext, useContext } from 'react';

import { useCreateListingWizardConnector } from '../hooks/useCreateListingWizardConnector';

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
  // Connector only needs a goBack handler; using parent navigation is acceptable for that.
  const parentNavigation = useNavigation<{ goBack: () => void }>();
  const vm = useCreateListingWizardConnector({ navigation: parentNavigation });
  return <CreateListingWizardVmContext.Provider value={vm}>{children}</CreateListingWizardVmContext.Provider>;
}

