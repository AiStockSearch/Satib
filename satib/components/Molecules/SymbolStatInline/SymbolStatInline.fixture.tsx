/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { SymbolStatInline } from './SymbolStatInline';

const L = appRestyleThemeLight.colors;

const icon = `<svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
<circle cx="9" cy="9" r="7" stroke="${L.chatAvatarGlyphMuted}" stroke-width="1.25" fill="none"/>
</svg>`;

const iconFilled = `<svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
<rect x="2" y="2" width="14" height="14" rx="3" fill="${L.foregroundSuccess}"/>
</svg>`;

export default {
  Default: () => <SymbolStatInline icon={icon} value='42' />,
  Zero: () => <SymbolStatInline icon={icon} value='0' />,
  Thousands: () => <SymbolStatInline icon={icon} value='12.5k' />,
  Dash: () => <SymbolStatInline icon={icon} value='—' />,
  LongNumber: () => <SymbolStatInline icon={iconFilled} value='1 048 576' />,
};
