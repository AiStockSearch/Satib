import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const statusModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    paddingTop: vs(28),
    paddingBottom: vs(24),
    width: '100%',
    alignItems: 'center',
  },
  mailIconWrap: {
    width: s(100),
    height: s(100),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(24),
  },
  successOuter: {
    width: s(100),
    height: s(100),
    borderRadius: s(45),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(24),
  },
  successInner: {
    width: s(74),
    height: s(74),
    borderRadius: s(37),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    color: '#23252C',
    marginBottom: vs(14),
  },
  description: {
    textAlign: 'center',
    color: '#949DA5',
    fontSize: ms(14),
    lineHeight: ms(16),
    marginBottom: vs(28),
  },
  button: {
    minHeight: vs(38),
    borderRadius: ms(8),
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CB1F3',
  },
  buttonText: {
    color: '#FFFFFF',
  },
});
