import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M6.3 3.6H13.7C14.4 3.6 15 4.2 15 4.9V17L10 14.3L5 17V4.9C5 4.2 5.6 3.6 6.3 3.6Z" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`;
}

export const BookmarkIcon = memo(function BookmarkIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

