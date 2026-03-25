import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18.6 8.8C17.5 6.5 15 4.9 12.2 4.9C8.6 4.9 5.7 7.8 5.7 11.4" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M5.4 15.2C6.5 17.5 9 19.1 11.8 19.1C15.4 19.1 18.3 16.2 18.3 12.6" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M17.9 7.1L18.9 9.9L16.1 9" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M6.1 16.9L5.1 14.1L7.9 15" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

export const AutorenewIcon = memo(function AutorenewIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

