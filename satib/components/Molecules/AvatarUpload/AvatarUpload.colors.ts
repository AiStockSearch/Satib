import type { ColorSchemeName } from 'react-native';

export type AvatarUploadColors = {
  bg: string;
  ring: string;
  overlayBg: string;
};

export const getAvatarUploadColors = (scheme: ColorSchemeName): AvatarUploadColors => ({
  bg: scheme === 'dark' ? 'rgba(255,255,255,0.10)' : '#E6E8EB',
  ring: scheme === 'dark' ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.08)',
  overlayBg: scheme === 'dark' ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)',
});

