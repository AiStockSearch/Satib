import { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import { s } from '@/utils/scale';

const HEART_XML = `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11 18.35l-1.1-1C5.4 13.36 2 10.42 2 6.75 2 4.66 3.66 3 5.75 3c1.18 0 2.31.51 3.25 1.47a4.34 4.34 0 0 1 3.25-1.47C14.34 3 16 4.66 16 6.75c0 3.67-3.4 6.61-7.9 10.6L11 18.35z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`;

type Props = {
  color: string;
};

export const MobileHeartOutlineGlyph = memo(function MobileHeartOutlineGlyph({ color }: Props) {
  return <SvgXml xml={HEART_XML} width={s(22)} height={s(22)} color={color} />;
});
