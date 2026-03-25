import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4 4.9C4 4.2 4.6 3.6 5.3 3.6H14.7C15.4 3.6 16 4.2 16 4.9V12.1C16 12.8 15.4 13.4 14.7 13.4H8.1L5.6 15.5V13.4H5.3C4.6 13.4 4 12.8 4 12.1V4.9Z" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M7.4 8.6H7.5" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M10 8.6H10.1" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M12.6 8.6H12.7" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;
}

export const EllipsisMessageIcon = memo(function EllipsisMessageIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

