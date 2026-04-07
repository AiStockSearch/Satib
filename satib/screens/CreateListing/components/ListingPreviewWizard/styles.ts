import { StyleSheet } from 'react-native';

export function createListingPreviewWizardStyles(params: { backgroundCanvas: string; surface: string; border: string }) {
  return StyleSheet.create({
    root: {
      backgroundColor: params.backgroundCanvas,
      flex: 1,
    },
  });
}

