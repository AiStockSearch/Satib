import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M6.5 20V4.2" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M6.7 5.2H14.1C15 5.2 15.7 5.9 15.7 6.8V7.4C15.7 8.3 16.4 9 17.3 9H18.5V14.2H16.9C16 14.2 15.3 13.5 15.3 12.6V12C15.3 11.1 14.6 10.4 13.7 10.4H6.7V5.2Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`;
}

export const FlagIcon = memo(function FlagIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

