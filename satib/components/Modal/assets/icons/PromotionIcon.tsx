import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 3.8L14.2 9.1L19.9 9.5L15.5 13.2L16.9 18.8L12 15.8L7.1 18.8L8.5 13.2L4.1 9.5L9.8 9.1L12 3.8Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`;
}

export const PromotionIcon = memo(function PromotionIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

