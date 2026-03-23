import { StyleSheet } from 'react-native';
import { ms, vs } from '@/utils/scale';

export const reviewReportModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  sectionTitle: {
    color: '#23252C',
    fontSize: ms(14),
    fontWeight: 'regular',
    marginBottom: vs(8),
  },
  reasonsWrap: {
    gap: vs(2),
  },
  commentWrap: {
    marginTop: vs(8),
    marginBottom: vs(8),
  },
  cancelButtonWrap: {
    marginTop: vs(8),
  },
});
