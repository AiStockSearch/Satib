import React, { memo, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';

import type { ModalIconProps } from '../index';

function buildXml(stroke: string) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 20.5C16.6944 20.5 20.5 16.6944 20.5 12C20.5 7.30558 16.6944 3.5 12 3.5C7.30558 3.5 3.5 7.30558 3.5 12C3.5 16.6944 7.30558 20.5 12 20.5Z" stroke="${stroke}" stroke-width="1.8"/>
  <path d="M12 12.3C13.6569 12.3 15 10.9569 15 9.3C15 7.64315 13.6569 6.3 12 6.3C10.3431 6.3 9 7.64315 9 9.3C9 10.9569 10.3431 12.3 12 12.3Z" stroke="${stroke}" stroke-width="1.8"/>
  <path d="M7.8 18.1C8.9 16.4 10.4 15.5 12 15.5C13.6 15.5 15.1 16.4 16.2 18.1" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M16.2 8.2L19 11" stroke="${stroke}" stroke-width="2.0" stroke-linecap="round"/>
  <path d="M19 8.2L16.2 11" stroke="${stroke}" stroke-width="2.0" stroke-linecap="round"/>
</svg>`;
}

export const UserBlockIcon = memo(function UserBlockIcon({ size = 20, color = 'black' }: ModalIconProps) {
  const xml = useMemo(() => buildXml(color), [color]);
  return <SvgXml xml={xml} width={size} height={size} />;
});

