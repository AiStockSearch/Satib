import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type NotFoundCtaButtonProps = {
  ctaLabel: string;
  onPressGoHome: () => void;
};

export function NotFoundCtaButton(props: NotFoundCtaButtonProps) {
  return (
    <TouchableOpacity
      accessibilityRole='button'
      onPress={props.onPressGoHome}
      style={styles.ctaButton}
      testID='not-found-go-home-button'
    >
      <Typography variant='button' weight='medium' family='inter' style={styles.ctaButtonText}>
        {props.ctaLabel}
      </Typography>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  ctaButton: {
    backgroundColor: '#4cb1f3',
    height: vs(40),
    paddingHorizontal: s(20),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: vs(2),
  },
  ctaButtonText: {
    color: '#fff',
  },
});

