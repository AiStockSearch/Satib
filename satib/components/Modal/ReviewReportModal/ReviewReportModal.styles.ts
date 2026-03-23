import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const reviewReportModalStyles = StyleSheet.create({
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
    marginTop: vs(8),
    fontSize: ms(16),
    fontWeight: 'bold',
    color: '#23252C',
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
  button: {
    minHeight: vs(38),
    borderRadius: ms(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButton: {
    backgroundColor: '#4CB1F3',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  cancelButton: {
    marginTop: vs(8),
    backgroundColor: '#E7E7EA',
  },
  submitText: {
    color: '#fff',
  },
  cancelText: {
    color: '#23252C',
  },
});
