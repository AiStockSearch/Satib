import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const paymentMethodModalStyles = StyleSheet.create({
  card: {
    width: '100%',
    alignSelf: 'center',
    borderTopLeftRadius: ms(20),
    borderTopRightRadius: ms(20),
    paddingTop: vs(8),
    paddingBottom: vs(8),
    paddingHorizontal: s(2),
    position: 'relative',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeButton: {
    paddingHorizontal: s(8),
    position: 'absolute',
    right: s(2),
    top: vs(4),
    zIndex: 2,
    paddingVertical: vs(4),
  },
  closeText: {
    color: '#4ea6e9',
    fontSize: ms(12),
    fontWeight: '500',
  },
  title: {
    color: '#22252d',
    fontSize: ms(16),
    fontWeight: '700',
    marginBottom: vs(12),
  },
  list: {
    gap: vs(4),
    marginBottom: vs(8),
  },
  row: {
    minHeight: vs(38),
    borderRadius: ms(12),
    borderWidth: 1.5,
    borderColor: '#e7e8ea',
    backgroundColor: '#ffffff',
    paddingHorizontal: s(16),
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowSelected: {
    borderColor: '#4ea6e9',
    backgroundColor: '#edf5ef',
  },
  rowDisabled: {
    opacity: 0.45,
  },
  methodIcon: {
    width: s(26),
    height: s(26),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: s(10),
  },
  rowContent: {
    flex: 1,
    marginRight: s(10),
  },
  rowTitle: {
    color: '#2b2d35',
    fontSize: ms(14),
    fontWeight: '500',
    lineHeight: vs(14),
  },
  rowDescription: {
    color: '#8f959f',
    fontSize: ms(12),
    fontWeight: '400',
    lineHeight: vs(14),
  },
  radioOuter: {
    width: s(20),
    height: s(20),
    borderRadius: s(8),
    borderWidth: 2,
    borderColor: '#4ea6e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: '#66c17c',
  },
  radioInner: {
    width: s(12),
    height: s(12),
    borderRadius: s(6),
    backgroundColor: '#66c17c',
  },
  bonusRow: {
    minHeight: vs(38),
    borderRadius: ms(10),
    borderWidth: 1,
    borderColor: '#e7e8ea',
    backgroundColor: '#ffffff',
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: vs(12),
  },
  bonusLabel: {
    color: '#2b2d35',
    fontSize: ms(14),
    fontWeight: '500',
    flex: 1,
    marginRight: s(8),
  },
  payButton: {
    borderRadius: ms(10),
    minHeight: vs(38),
    backgroundColor: '#66c17c',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: ms(14),
    fontWeight: '700',
  },
});
