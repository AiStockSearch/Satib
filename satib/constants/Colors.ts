/**
 * @deprecated Prefer `useTheme<AppRestyleTheme>()` + семантические ключи из `restyleTheme`.
 * Оставлен для постепенной миграции legacy-компонентов: значения берутся из Crystal-темы, без hex.
 */
import { appRestyleThemeDark, appRestyleThemeLight } from '@/theme/restyleTheme';
import { ms, s, vs } from '@/utils/scale';
import { StyleSheet } from 'react-native';
const light = appRestyleThemeLight.colors;
const dark = appRestyleThemeDark.colors;

export const colorsLight = {
  footerLink: {
    background: '#F7F7F7',
    text: '#969DA3',
    link: '#969DA3',
  },
  external: {
    text: '#4CB1F3',
  },
  badge: {
    backgroundColor: '#6EC684',
    text: '#FFFFFF',
  },
  dangerPrimary: {
    text: '#DA3542',
  },
  mainColor: {
    background: '#FFFFFF',
    text: '#232325',
  },
  linearGradient: {
    start: '#F5E0C1',
    end: '#91CAF2',
  },
  avatarUploadPickerBackdrop: 'rgba(0, 0, 0, 0.18)',
};

export const colorsDark = {
  footerLink: {
    background: '#2C2C2E',
    text: '#8E8E93',
    link: '#98989D',
  },
  badge: {
    backgroundColor: '#6EC684',
    text: '#FFFFFF',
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
  avatarUploadPickerBackdrop: 'rgba(0, 0, 0, 0.55)',
};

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


class ColorsState {
  private static singleton: ColorsState | null = null;
  private currentColorScheme: 'colorsLight' | 'colorsDark' = 'colorsLight';

  private constructor() {
    this.currentColorScheme = 'colorsLight';
  }

  static instance(): ColorsState {
    if (!ColorsState.singleton) {
      ColorsState.singleton = new ColorsState();
    }
    return ColorsState.singleton;
  }

  changeColorScheme(nextColorScheme: 'colorsLight' | 'colorsDark') {
    this.currentColorScheme = nextColorScheme;
  }

  get colors() {
    return {
      colorsLight: colorsLight,
      colorsDark: colorsDark,
    }[this.currentColorScheme];
  }
  get stylesInput() {
    return {
      fieldWrap: {
        borderRadius: ms(12),
        backgroundColor: this.colors.footerLink.background,
        paddingHorizontal: s(12),
        paddingVertical: vs(12),
        minHeight: vs(160),
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: this.colors.footerLink.text,
      },
      input: {
        flex: 1,
        minHeight: vs(20),
        fontSize: ms(14),
        lineHeight: ms(18),
        color: this.colors.mainColor.text,
        padding: 0,
        margin: 0,
        textAlignVertical: 'top',
      }
    }
  }
}
interface ColorsTypes {
  mainColor: { background: string, text: string };
  footerLink: { background: string, text: string, link: string };
  external: { text: string };
  badge: { backgroundColor: string, text: string };
  dangerPrimary: { text: string };
  linearGradient: { start: string, end: string };
  avatarUploadPickerBackdrop: string;
  stylesInput: {
    fieldWrap: {
      borderRadius: number;
      backgroundColor: string;
      paddingHorizontal: number;
      paddingVertical: number;
      minHeight: number;
      borderWidth: number;
      borderColor: string;
    };
    input: {
      flex: number;
      minHeight: number;
      fontSize: number;
      lineHeight: number;
      color: string;
    };
  };
}


export const colors = ColorsState.instance().colors as ColorsTypes;
export const colorsInputStyles = ColorsState.instance().stylesInput as {
  fieldWrap: {
    borderRadius: number;
    backgroundColor: string;
    paddingHorizontal: number;
    paddingVertical: number;
    minHeight: number;
    borderWidth: number;
    borderColor: string;
  };
  input: {
    flex: number;
    minHeight: number;
    fontSize: number;
    lineHeight: number;
    color: string;
  };
};