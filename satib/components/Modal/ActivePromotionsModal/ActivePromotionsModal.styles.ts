import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const activePromotionsModalStyles = StyleSheet.create({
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
  title: {
    color: '#23252C',
    marginTop: vs(8),
    marginBottom: vs(14),
    fontSize: ms(16),
    fontWeight:'bold'
  },
  list: {
    gap: vs(8),
  },
  itemCard: {
    backgroundColor: '#F2F2F3',
    borderRadius: ms(8),
    height: vs(52),
    paddingHorizontal: s(12),
    paddingVertical: vs(6),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(12),
    marginVertical: vs(2),
  },
  itemIconWrap: {
    width: s(26),
    height: s(26),
    borderRadius: ms(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
    gap: vs(4),
  },
  itemTitle: {
    color: '#23252C',
    fontSize: ms(14),
    lineHeight: ms(16),
  },
  itemStatus: {
    color: '#23252C',
    fontSize: ms(12),
    lineHeight: ms(14),
  },
});
