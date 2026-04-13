import { StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type HomeAccordionCardThemeColors = Pick<
  AppRestyleTheme['colors'],
  'homeAccordionThumbSurface' | 'homeAccordionThumbBorder' | 'iconBackgroundDark' | 'figmaTextInverse'
>;

/** Bottom scrim: `iconBackgroundDark` @ 0.35 — читаемость текста поверх фото (RF home accordion). */
export const homeAccordionCardStaticStyles = StyleSheet.create({
  pressable: {
    flex: 1,
    borderRadius: s(15),
    overflow: 'hidden',
    borderWidth: 1,
  },
  inner: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  /** Последним в merge AppImage — убираем дефолтный border сетки. */
  imageContainer: {
    flex: 1,
    borderWidth: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: s(12),
    paddingTop: vs(8),
    paddingBottom: vs(10),
    minHeight: vs(52),
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
  },
  footerText: {
    position: 'relative',
    zIndex: 1,
  },
  titleText: {
    fontSize: ms(14),
    lineHeight: vs(18),
  },
  subtitleText: {
    fontSize: ms(11),
    lineHeight: vs(14),
    marginTop: vs(2),
  },
});

export function createHomeAccordionCardThemedStyles(colors: HomeAccordionCardThemeColors) {
  return StyleSheet.create({
    pressable: {
      backgroundColor: colors.homeAccordionThumbSurface,
      borderColor: colors.homeAccordionThumbBorder,
    },
    scrim: {
      backgroundColor: colors.iconBackgroundDark,
      opacity: 0.35,
    },
    title: {
      color: colors.figmaTextInverse,
    },
    subtitle: {
      color: colors.figmaTextInverse,
      opacity: 0.85,
    },
  });
}
