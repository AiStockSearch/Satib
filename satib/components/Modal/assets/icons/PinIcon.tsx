import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M14.5 3.5L20.5 9.5" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M13.1 4.9L19.1 10.9" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M10.6 6.2L17.8 13.4L14.6 16.6L7.4 9.4L10.6 6.2Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M9.8 14.2L5.2 18.8" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M10.9 15.3L9.5 22" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
}

export const PinIcon = memo(function PinIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

