import { s, vs } from '@/utils/scale';
import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: vs(24),
    paddingTop: vs(16),
  },
  headerRow: {
    paddingHorizontal: s(16),
    paddingTop: vs(8),
  },
  backButton: {
    width: s(28),
    height: s(28),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: s(8),
  },
  body: {
    paddingHorizontal: s(16),
    gap: vs(15)
  },
  title: {
    fontSize: vs(20),
    lineHeight: vs(24)
  },
  intro: {
    fontSize: vs(14),
    lineHeight: vs(18)
  },
  section: {
    gap: vs(5)
  },
  sectionHeading: {
    marginBottom: vs(10),
  },
  paragraph: {
    marginBottom: vs(6),
  },
  bulletRow: {
    flexDirection: 'row',
    gap: vs(6),
    alignItems: 'flex-start',
    marginBottom: vs(6),
  },
  bulletDot: {
    opacity: 0.8,
    fontSize: vs(14),
    lineHeight: vs(16)
  },
  bulletText: {
    flex: 1,
    fontSize: vs(14),
    lineHeight: vs(18)
  },
  contactWrap: {
    marginBottom: vs(30),
  },
});
