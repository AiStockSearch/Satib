import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const actionModalStyles = StyleSheet.create({
  card: {
    // backgroundColor: '#F2F2F3',
    gap:ms(10),
    borderRadius: ms(16),
    width: '100%',
  },
  title: {
    textAlign: 'left',
    fontSize: ms(18),
    fontWeight:'bold'
  },
  description: {
    textAlign: 'left',
    color: '#949DA5',
    fontSize:ms(14),
    lineHeight: ms(14),
    marginBottom: vs(14),
  },
  button: {
    height: vs(36),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#4E5256',
  },
});
