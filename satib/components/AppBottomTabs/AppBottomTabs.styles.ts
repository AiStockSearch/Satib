import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const TAB_BAR_HEIGHT = vs(40);

export const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#f7f7f7',
    paddingHorizontal: s(16),
    paddingTop: vs(40),
    paddingBottom: vs(28),
    position: 'relative',
  },
  footerTextBlock: {
    paddingRight: s(92),
  },
  footerText: {
    color: '#969da3',
    lineHeight: vs(20),
  },
  footerTextParagraph: {
    marginTop: vs(10),
  },
  footerLink: {
    textDecorationLine: 'underline',
    color: '#969da3',
  },
  socialRow: {
    position: 'absolute',
    left: s(16),
    bottom: vs(18),
    flexDirection: 'row',
    gap: s(12),
  },
  socialIconCircle: {
    width: s(44),
    height: s(44),
    borderRadius: ms(16),
    overflow: 'hidden',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialInstagram: {
    width: s(44),
    height: vs(44),
    resizeMode: 'contain',
  },
  socialTelegram: {
    width: s(44),
    height: vs(44),
    resizeMode: 'contain',
  },
  socialTelegramOverlay: {
    position: 'absolute',
    width: '56%',
    height: '54%',
    left: '25%',
    top: '18%',
    resizeMode: 'contain',
  },
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 0,
    borderRadius: 50,
    height: TAB_BAR_HEIGHT,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  row: {
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    flex: 1,
    overflow: 'hidden',
    padding: s(4),
  },
  tabButton: {
    flex: 1,
    borderRadius: ms(10),
  },
  activeLeft: {
    borderTopLeftRadius: s(16),
    borderBottomLeftRadius: s(16),
  },
  activeRight: {
    borderTopRightRadius: s(16),
    borderBottomRightRadius: s(16),
  },
  tabButtonActive: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: s(2),
  },
  iconRelative: {
    position: 'relative',
  },
  ctaSpacer: {
    width: s(44),
    height: s(44),
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    width: s(5),
    height: vs(5),
    borderRadius: ms(999),
    backgroundColor: '#FF3B30',
  },
  badgeDotOuter: {
    position: 'absolute',
    top: vs(1),
    right: s(1),
    width: s(8),
    height: vs(8),
    backgroundColor: 'white',
    borderRadius: ms(999),
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: s(44),
    height: s(44),
    backgroundColor: 'white',
    alignItems: 'center',
    borderRadius: ms(55),
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.39,
    shadowRadius: 8.3,
    elevation: 13,
  },
  ctaInner: {
    width: s(28),
    height: s(28),
    borderRadius: ms(999),
    backgroundColor: '#6EC684',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
