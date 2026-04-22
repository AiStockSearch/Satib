import { useCallback } from 'react';

import { navigateToHomeFeed } from '@/navigation/navigate/navigateToHomeFeed';
import type { AppStackParamList } from '@/navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type AppNavigate = NativeStackNavigationProp<AppStackParamList>['navigate'];

export function useCreateListingNavigationHandlers(input: {
  stepIndex: number;
  goBack: () => void;
  navigate: AppNavigate;
  onWizardBack: () => void;
  onWizardReset: () => void;
  onPublishReset: () => void;
  setModerationModalVisible: (v: boolean) => void;
}) {
  const {
    stepIndex,
    goBack,
    navigate,
    onWizardBack,
    onWizardReset,
    onPublishReset,
    setModerationModalVisible,
  } = input;

  const onPressHeaderBack = useCallback(() => {
    if (stepIndex > 0) {
      onWizardBack();
      return;
    }
    goBack();
  }, [goBack, onWizardBack, stepIndex]);

  const onCloseModerationModal = useCallback(() => {
    setModerationModalVisible(false);
    onWizardReset();
    onPublishReset();
    navigateToHomeFeed(navigate);
  }, [navigate, onPublishReset, onWizardReset, setModerationModalVisible]);

  const onPressHeaderHome = useCallback(() => {
    navigateToHomeFeed(navigate);
  }, [navigate]);

  return { onPressHeaderBack, onCloseModerationModal, onPressHeaderHome };
}

