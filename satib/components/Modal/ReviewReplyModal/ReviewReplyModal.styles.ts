import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const reviewReplyModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  closeText: {
    color: '#4CB1F3',
    fontSize: ms(12),
    fontWeight: '700',
  },
  closeButton: {
    position: 'absolute',
    right: s(2),
    paddingHorizontal: s(4),
    paddingVertical: vs(4),
    zIndex: 2,
  },
  title: {
    marginBottom: vs(12),
    fontSize: ms(16),
    fontWeight: 'bold',
    color: '#23252C',
  },
  button: {
    marginTop: vs(12),
    minHeight: vs(38),
    borderRadius: ms(10),
    backgroundColor: '#4CB1F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
  },
});
