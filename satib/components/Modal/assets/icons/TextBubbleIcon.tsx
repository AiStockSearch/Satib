import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M6.2 15.7L3 17V4.8C3 3.8 3.8 3 4.8 3H15.2C16.2 3 17 3.8 17 4.8V12.4C17 13.4 16.2 14.2 15.2 14.2H7.3L6.2 15.7Z" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M6.3 7.1H13.7" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M6.3 10.2H11.1" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;
}

export const TextBubbleIcon = memo(function TextBubbleIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

