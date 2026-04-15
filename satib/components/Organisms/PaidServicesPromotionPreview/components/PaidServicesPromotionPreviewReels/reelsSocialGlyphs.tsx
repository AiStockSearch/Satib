import { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import { s } from '@/utils/scale';

const HEART_XML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.22836 5.1861C2.37913 4.82209 2.60011 4.49134 2.87869 4.21275C3.15727 3.93414 3.48799 3.71315 3.85197 3.56237C4.21595 3.41159 4.60606 3.33398 5.00003 3.33398C5.39399 3.33398 5.78411 3.41159 6.14808 3.56237C6.51206 3.71315 6.84278 3.93414 7.12136 4.21275L8.00003 5.09148L8.87869 4.21275C9.4413 3.65009 10.2044 3.33399 11 3.33399C11.7957 3.33399 12.5587 3.65009 13.1214 4.21275C13.684 4.7754 14 5.53853 14 6.33425C14 7.12997 13.684 7.89309 13.1214 8.45575L8.00003 13.5775L2.87869 8.45575C2.60011 8.17715 2.37913 7.84641 2.22836 7.4824C2.0776 7.11839 2 6.72825 2 6.33425C2 5.94025 2.0776 5.55011 2.22836 5.1861Z" stroke="currentColor" stroke-width="0.982547" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const COMMENT_XML = `<<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.83492 12.6171L2.82223 14.3091C2.74934 14.3703 2.66048 14.4095 2.56609 14.422C2.47169 14.4345 2.3757 14.4198 2.28938 14.3796C2.20307 14.3394 2.13003 14.2754 2.07885 14.1951C2.02768 14.1148 2.00049 14.0216 2.00049 13.9263V3.99999C2.00049 3.86739 2.05317 3.74021 2.14694 3.64644C2.2407 3.55268 2.36788 3.5 2.50049 3.5H13.5005C13.6331 3.5 13.7603 3.55268 13.854 3.64644C13.9478 3.74021 14.0005 3.86739 14.0005 3.99999V11.9999C14.0005 12.1325 13.9478 12.2597 13.854 12.3534C13.7603 12.4472 13.6331 12.4999 13.5005 12.4999H5.15666C5.03896 12.4999 4.92502 12.5414 4.83492 12.6171Z" stroke="currentColor" stroke-width="0.982497" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8 8.74998C8.41421 8.74998 8.75 8.4142 8.75 7.99999C8.75 7.58578 8.41421 7.25 8 7.25C7.58579 7.25 7.25 7.58578 7.25 7.99999C7.25 8.4142 7.58579 8.74998 8 8.74998Z" fill="currentColor"/>
<path d="M5.00049 8.74998C5.4147 8.74998 5.75049 8.4142 5.75049 7.99999C5.75049 7.58578 5.4147 7.25 5.00049 7.25C4.58627 7.25 4.25049 7.58578 4.25049 7.99999C4.25049 8.4142 4.58627 8.74998 5.00049 8.74998Z" fill="currentColor"/>
<path d="M11 8.74998C11.4142 8.74998 11.75 8.4142 11.75 7.99999C11.75 7.58578 11.4142 7.25 11 7.25C10.5858 7.25 10.25 7.58578 10.25 7.99999C10.25 8.4142 10.5858 8.74998 11 8.74998Z" fill="currentColor"/>
</svg>
`;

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
