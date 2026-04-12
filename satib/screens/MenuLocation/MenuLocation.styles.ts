import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';

export const createMenuLocationStyles = () =>
  StyleSheet.create({
    footer: {
      paddingHorizontal: s(16),
      paddingTop: vs(16),
      gap: vs(12),
    },
  });
