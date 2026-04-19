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

const colorScheme = 'colorsDark'

export const colorsLight = {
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

export const colorsDark = {
  footerLink: {
    background: '#2C2C2E',
    text: '#8E8E93',
    link: '#98989D',
  },
  external: {
    text: '#5AC8FA',
  },
  mainColor: {
    background: '#1C1C1E',
    text: '#F2F2F7',
  },
}

export const colors = {colorsLight, colorsDark}[colorScheme]