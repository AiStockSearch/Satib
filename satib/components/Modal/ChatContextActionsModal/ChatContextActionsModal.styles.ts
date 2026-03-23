import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const chatContextActionsModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  list: {
    marginTop: vs(8),
    gap: vs(8),
  },
  row: {
    borderRadius: ms(8),
    overflow: 'hidden',
  },
  leadingFallback: {
    width: s(22),
    height: s(22),
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrap: {
    width: s(32),
    height: s(32),
    borderRadius: s(50),
    backgroundColor: 'rgba(0,0,0,0.08)',
    overflow: 'hidden',
    resizeMode: 'cover',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#23252C',
    fontSize: ms(11),
    lineHeight: ms(12),
  },
  listingThumb: {
    width: s(32),
    height: s(32),
    borderRadius: s(50),
    backgroundColor: '#E7E7EA',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  listingImage: {
    width: s(32),
    height: s(32),
    borderRadius: ms(4),
    resizeMode: 'cover',
  },
});
