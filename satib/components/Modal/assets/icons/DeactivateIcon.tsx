import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 6.2V12.2" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M16.6 7.6C18.1 8.9 19 10.9 19 13.1C19 16.9 15.9 20 12.1 20C8.3 20 5.2 16.9 5.2 13.1C5.2 10.9 6.1 8.9 7.6 7.6" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
}

export const DeactivateIcon = memo(function DeactivateIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

