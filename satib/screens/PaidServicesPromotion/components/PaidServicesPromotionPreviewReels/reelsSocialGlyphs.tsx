import { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import { s } from '@/utils/scale';

const HEART_XML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 20.35l-1.45-1.32C5.4 14.36 2 11.47 2 7.75 2 5.66 3.66 4 5.75 4 7.64 4 9.27 5.03 10 6.5 10.73 5.03 12.36 4 14.25 4 16.34 4 18 5.66 18 7.75c0 3.72-3.4 6.61-8.55 11.28L12 20.35z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" fill="none"/>
</svg>`;

const COMMENT_XML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 18l1.5-4.5H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3.5a3 3 0 0 1-3 3h-7.5L5 18z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`;

const SHARE_XML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 3v10M8 7l4-4 4 4M5 21h14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

type Props = {
  color: string;
};

export const ReelsHeartGlyph = memo(function ReelsHeartGlyph({ color }: Props) {
  return <SvgXml xml={HEART_XML} width={s(24)} height={s(24)} color={color} />;
});

export const ReelsCommentGlyph = memo(function ReelsCommentGlyph({ color }: Props) {
  return <SvgXml xml={COMMENT_XML} width={s(24)} height={s(24)} color={color} />;
});

export const ReelsShareGlyph = memo(function ReelsShareGlyph({ color }: Props) {
  return <SvgXml xml={SHARE_XML} width={s(24)} height={s(24)} color={color} />;
});
