import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4.7 19.3H7.9L18.3 8.9C18.7 8.5 18.7 7.9 18.3 7.5L16.5 5.7C16.1 5.3 15.5 5.3 15.1 5.7L4.7 16.1V19.3Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M13.8 6.9L17.1 10.2" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M4.7 19.3L8.3 18.9" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
}

export const EditIcon = memo(function EditIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

