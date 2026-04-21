import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
export const TAB_BAR_HEIGHT = vs(40);

/**
 * Минимальная высота полоски ввода в чате (синхронно с `ChatDialog` inputBar).
 */
export const CHAT_COMPOSER_MIN_HEIGHT = vs(52);

/**
 * Отступ снизу экрана до зоны, куда можно класть интерактив (поле ввода и т.д.),
 * чтобы не пересекаться с плавающим таббаром (`AppBottomTabs.view`: marginBottom + pill + CTA).
 */
export function getFloatingBottomTabClearance(safeAreaBottom: number): number {
  const marginBottom = Math.max(safeAreaBottom, vs(10));
  const ctaReach = vs(20) + vs(44);
  const gapAboveChrome = vs(10);
  return marginBottom + ctaReach + gapAboveChrome;
}

/**
 * Статические размеры таббара. Цвета бордера/фона задаются в `AppBottomTabs.view` через палитру.
 * `shadowColor` / фон CTA — именованные значения RN без hex.
 */
export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 0,
    borderRadius: 50,
    height: TAB_BAR_HEIGHT,
    borderWidth: 1,
    shadowColor: 'black',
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
  },
  badgeDotOuter: {
    position: 'absolute',
    top: vs(1),
    right: s(1),
    width: s(8),
    height: vs(8),
    borderRadius: ms(999),
    alignItems: 'center',
    justifyContent: 'center',
  },
  /** Числовой бейдж таба «Избранное» (локальный счётчик pin). */
  badgeCountOuter: {
    position: 'absolute',
    top: vs(-5),
    right: vs(-8),
    minWidth: s(14),
    height: vs(14),
    paddingHorizontal: s(3),
    borderRadius: ms(999),
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCountText: {
    fontSize: ms(9),
    fontWeight: '700',
    lineHeight: ms(11),
    includeFontPadding: false,
    textAlignVertical: 'center',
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
    shadowColor: 'black',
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
    alignItems: 'center',
    justifyContent: 'center',
  },
});
