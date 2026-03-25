import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 4.5L21 20H3L12 4.5Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M12 9V14" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M12 17.1H12.01" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;
}

export const WarningIcon = memo(function WarningIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

