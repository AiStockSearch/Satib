import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const statusModalStyles = StyleSheet.create({
  card: {
    backgroundColor: '#F2F2F3',
    borderRadius: ms(16),
    paddingHorizontal: s(20),
    paddingTop: vs(28),
    paddingBottom: vs(24),
    width: '100%',
    alignItems: 'center',
  },
  mailIconWrap: {
    width: s(116),
    height: s(116),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(24),
  },
  successOuter: {
    width: s(110),
    height: s(110),
    borderRadius: s(55),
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
    lineHeight: 41 / 2,
    marginBottom: vs(28),
  },
  button: {
    minHeight: vs(56),
    borderRadius: ms(14),
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CB1F3',
  },
  buttonText: {
    color: '#FFFFFF',
  },
});
