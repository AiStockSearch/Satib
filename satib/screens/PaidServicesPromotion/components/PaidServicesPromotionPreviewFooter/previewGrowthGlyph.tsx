import { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import { s } from '@/utils/scale';

const CHART_XML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 16V4M3 16h14M7 12l3-4 3 2 4-5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

type Props = {
  color: string;
};

export const PreviewGrowthGlyph = memo(function PreviewGrowthGlyph({ color }: Props) {
  return <SvgXml xml={CHART_XML} width={s(20)} height={s(20)} color={color} />;
});
