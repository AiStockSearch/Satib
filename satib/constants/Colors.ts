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

const colorScheme = 'colorsLight'

export const colorsLight = {
  footerLink: {
    background: '#F7F7F7',
    text: '#969DA3',
    link: '#969DA3',
  },
  external:{
    text:'#4CB1F3'
  },
  badge:{
    backgroundColor:'#6EC684',
    text:'#FFFFFF'
  },
  dangerPrimary: {
    text: '#DA3542',
  },
  mainColor:{
    background: '#FFFFFF',
    text:'#232325'
  },
  linearGradient: {
    start: '#F5E0C1',
    end: '#91CAF2',
  },
}

export const colorsDark = {
  footerLink: {
    background: '#2C2C2E',
    text: '#8E8E93',
    link: '#98989D',
  },
  badge:{
    backgroundColor:'#6EC684',
    text:'#FFFFFF'
  },
  dangerPrimary: {
    text: '#DA354D',
  },
  external: {
    text: '#5AC8FA',
  },
  mainColor: {
    background: '#1C1C1E',
    text: '#F2F2F7',
  },
  linearGradient: {
    start: '#3F362C',
    end: '#1F3D54',
  },
}

export const colors = {colorsLight, colorsDark}[colorScheme]