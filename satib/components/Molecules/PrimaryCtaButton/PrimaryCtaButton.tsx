import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type PrimaryCtaButtonProps = {
  label: string;
  onPress: () => void;
  testID?: string;
};

export function PrimaryCtaButton({ label, onPress, testID = 'primary-cta-button' }: PrimaryCtaButtonProps) {
  return (
    <TouchableOpacity accessibilityRole='button' onPress={onPress} style={styles.button} testID={testID}>
      <Typography variant='button' weight='medium' family='inter' style={styles.buttonText}>
        {label}
      </Typography>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4cb1f3',
    height: vs(40),
    paddingHorizontal: s(20),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: vs(2),
  },
  buttonText: {
    color: '#fff',
  },
});
