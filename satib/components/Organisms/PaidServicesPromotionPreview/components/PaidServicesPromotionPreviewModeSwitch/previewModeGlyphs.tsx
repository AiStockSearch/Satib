import { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import { s } from '@/utils/scale';

const DESKTOP_XML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/>
<path d="M8 18h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
<path d="M12 16v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

const MOBILE_XML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/>
<path d="M10 19h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

const REELS_XML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="4" y="5" width="12" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/>
<path d="M16 10l4-2v8l-4-2V10z" fill="currentColor"/>
</svg>`;

type GlyphProps = {
  size?: number;
  color: string;
};

export const PreviewModeDesktopGlyph = memo(function PreviewModeDesktopGlyph({
  size = 24,
  color,
}: GlyphProps) {
  return <SvgXml xml={DESKTOP_XML} width={s(size)} height={s(size)} color={color} />;
});

export const PreviewModeMobileGlyph = memo(function PreviewModeMobileGlyph({
  size = 24,
  color,
}: GlyphProps) {
  return <SvgXml xml={MOBILE_XML} width={s(size)} height={s(size)} color={color} />;
});

export const PreviewModeReelsGlyph = memo(function PreviewModeReelsGlyph({
  size = 24,
  color,
}: GlyphProps) {
  return <SvgXml xml={REELS_XML} width={s(size)} height={s(size)} color={color} />;
});
