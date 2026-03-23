import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const chatContextActionsModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  closeButton: {
    position: 'absolute',
    right: s(2),
    paddingHorizontal: s(4),
    paddingVertical: vs(4),
    zIndex: 2,
  },
  closeText: {
    color: '#4CB1F3',
    fontSize: ms(12),
  },
  list: {
    marginTop: vs(8),
    gap: vs(8),
  },
  row: {
    minHeight: vs(38),
    borderRadius: ms(8),
    backgroundColor: '#F2F2F3',
    paddingHorizontal: s(12),
    paddingVertical: vs(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(12),
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(12),
    flex: 1,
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
  label: {
    color: '#23252C',
    flexShrink: 1,
    fontSize: ms(14),
    lineHeight: ms(14),
    letterSpacing: -0.5,
    flexWrap: 'wrap',
    flex: 1,
  },
  trailingText: {
    color: '#4CB1F3',
    flexShrink: 0,
    textAlign: 'right',
    letterSpacing: -0.5,
    fontSize: ms(14),
    width: s(85),
    lineHeight: ms(14),
  },
});
