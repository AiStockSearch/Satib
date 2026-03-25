import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M5.5 6.2H14.5" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M8.1 6.2V5.2C8.1 4.5 8.7 4 9.4 4H10.6C11.3 4 11.9 4.5 11.9 5.2V6.2" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M6.6 6.8L7.2 15.3C7.2 16.2 7.9 17 8.8 17H11.2C12.1 17 12.8 16.2 12.8 15.3L13.4 6.8" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M9 9V14" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M11 9V14" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;
}

export const TrashIcon = memo(function TrashIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

