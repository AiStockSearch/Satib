import { useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';

export type UseCreateListingBackHandlerInput = {
  stepIndex: number;
  onGoBack: () => void;
  onWizardBack: () => void;
};

export function useCreateListingBackHandler(input: UseCreateListingBackHandlerInput) {
  const { stepIndex, onGoBack, onWizardBack } = input;
  const categoryPickerOpenRef = useRef(false);
  const [pickerCloseSignal, setPickerCloseSignal] = useState(0);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stepIndex === 0 && categoryPickerOpenRef.current) {
        setPickerCloseSignal((s) => s + 1);
        return true;
      }
      if (stepIndex > 0) {
        onWizardBack();
        return true;
      }
      onGoBack();
      return true;
    });

    return () => sub.remove();
  }, [onGoBack, onWizardBack, stepIndex]);

  return {
    categoryPickerOpenRef,
    pickerCloseSignal,
  };
}

