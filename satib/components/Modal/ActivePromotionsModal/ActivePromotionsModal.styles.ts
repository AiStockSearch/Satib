import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const activePromotionsModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  list: {
    marginTop: vs(8),
  },
  itemCard: {
    backgroundColor: '#F2F2F3',
    borderRadius: ms(8),
    minHeight: vs(58),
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
  itemAmount: {
    color: '#1F1F1F',
    fontSize: ms(12),
    lineHeight: ms(14),
  },
  itemStatus: {
    color: '#23252C',
    fontSize: ms(12),
    lineHeight: ms(14),
  },
});
