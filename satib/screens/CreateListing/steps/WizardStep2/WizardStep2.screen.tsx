import { StyleSheet, View } from 'react-native';

import type { CharacteristicWizardProps } from '../../components/CharacteriscticWizard/types';
import { CharacteristicWizard } from '../../components/CharacteriscticWizard';

export function WizardStep2Screen(props: CharacteristicWizardProps) {
  return (
    <View style={styles.root} testID="listing-wizard-step-2-root">
      <CharacteristicWizard {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

