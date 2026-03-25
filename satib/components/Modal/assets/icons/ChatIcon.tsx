import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M6.2 18.2L4 19V7C4 5.9 4.9 5 6 5H18C19.1 5 20 5.9 20 7V14C20 15.1 19.1 16 18 16H8.4L6.2 18.2Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M8 9.3H16" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M8 12.2H13" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
}

export const ChatIcon = memo(function ChatIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

