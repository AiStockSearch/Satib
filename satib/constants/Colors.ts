/**
 * @deprecated Prefer `useTheme<AppRestyleTheme>()` + семантические ключи из `restyleTheme`.
 * Оставлен для постепенной миграции legacy-компонентов: значения берутся из Crystal-темы, без hex.
 */
import { appRestyleThemeDark, appRestyleThemeLight } from '@/theme/restyleTheme';

const light = appRestyleThemeLight.colors;
const dark = appRestyleThemeDark.colors;

export default {
  light: {
    text: light.body,
    background: light.backgroundRegular,
    tint: light.tabIconActive,
    tabIconDefault: light.tabMutedForeground,
    tabIconSelected: light.tabIconActive,
  },
  dark: {
    text: dark.body,
    background: dark.backgroundRegular,
    tint: dark.tabIconActive,
    tabIconDefault: dark.tabMutedForeground,
    tabIconSelected: dark.tabIconActive,
  },
} as const;


export const colors = {
  footerLink: {
    background: '#F7F7F7',
    text: '#969DA3',
    link: '#969DA3',
  },
  external:{
    text:'#4CB1F3'
  },
  mainColor:{
    background: '#FFFFFF',
    text:'#232325'
  }
}
