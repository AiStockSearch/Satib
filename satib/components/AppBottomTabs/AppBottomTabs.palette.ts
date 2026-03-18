import Colors from '@/constants/Colors';

export type BottomTabsColorScheme = 'light' | 'dark';

export type Palette = {
  bg: string;
  text: string;
  muted: string;
  border: string;
  active: string;
  activeBg: string;
  ctaBg: string;
};

export function getBottomTabsPalette(colorScheme: BottomTabsColorScheme): Palette {
  const bg = Colors[colorScheme].background;
  const text = Colors[colorScheme].text;
  const muted = colorScheme === 'dark' ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)';
  const border = colorScheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
  const active = Colors[colorScheme].tint;
  const activeBg = 'rgba(2,123,213,0.10)';
  const ctaBg = '#57C271';
  return { bg, text, muted, border, active, activeBg, ctaBg };
}
