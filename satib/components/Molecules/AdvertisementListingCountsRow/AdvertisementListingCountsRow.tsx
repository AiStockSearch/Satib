import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SymbolStatInline } from '@/components/Molecules/SymbolStatInline';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import type { AdvertisementListingCountsRowProps } from './AdvertisementListingCountsRow.types';

const GLYPH = '{{GLYPH}}';

const SVG_TEMPLATES = [
  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.66714 9.65368C1.44428 9.24617 1.44429 8.75371 1.66715 8.3462C3.08334 5.75669 5.83613 4 8.99997 4C12.1639 4 14.9167 5.75674 16.3329 8.34632C16.5557 8.75383 16.5557 9.24629 16.3328 9.6538C14.9167 12.2433 12.1639 14 9.00003 14C5.83614 14 3.08331 12.2433 1.66714 9.65368Z" stroke="${GLYPH}" stroke-width="1.25"/>
<circle cx="9" cy="9" r="2.5" stroke="${GLYPH}" stroke-width="1.25"/>
</svg>
`,
  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.50691 5.83346C2.67652 5.42399 2.92513 5.05193 3.23853 4.73853C3.55193 4.42513 3.92399 4.17652 4.33346 4.00691C4.74294 3.8373 5.18181 3.75 5.62503 3.75C6.06824 3.75 6.50712 3.8373 6.9166 4.00691C7.32607 4.17652 7.69813 4.42513 8.01153 4.73853L9.00003 5.72703L9.98853 4.73853C10.6215 4.10559 11.4799 3.75001 12.375 3.75001C13.2701 3.75001 14.1286 4.10559 14.7615 4.73853C15.3945 5.37147 15.75 6.22992 15.75 7.12503C15.75 8.02014 15.3945 8.87859 14.7615 9.51153L9.00003 15.273L3.23853 9.51153C2.92513 9.19813 2.67652 8.82607 2.50691 8.4166C2.3373 8.00712 2.25 7.56824 2.25 7.12503C2.25 6.68181 2.3373 6.24294 2.50691 5.83346Z" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.5023 14.8525C12.118 16.2369 8.57283 14.9361 5.58398 11.9473C2.59514 8.95842 1.2944 5.41328 2.67871 4.02896L3.59017 3.1175C4.2194 2.48827 5.25622 2.50491 5.90597 3.15466L7.31774 4.56643C7.96749 5.21618 7.98412 6.253 7.35489 6.88223L7.15912 7.078C6.81939 7.41773 6.78615 7.96578 7.10182 8.34832C7.40631 8.71731 7.73457 9.08483 8.0905 9.44075C8.44642 9.79668 8.81394 10.1249 9.18293 10.4294C9.56546 10.7451 10.1135 10.7119 10.4532 10.3721L10.649 10.1764C11.2783 9.54713 12.3151 9.56376 12.9648 10.2135L14.3766 11.6253C15.0263 12.275 15.043 13.3119 14.4137 13.9411L13.5023 14.8525Z" stroke="${GLYPH}" stroke-width="1.0625"/>
<path d="M12.4855 6.90832C12.3126 6.48673 12.0551 6.09175 11.7128 5.74943C11.3898 5.42644 11.0199 5.1789 10.625 5.00681" stroke="${GLYPH}" stroke-width="1.0625" stroke-linecap="round"/>
<path d="M10.625 2.59424C11.5704 2.93673 12.4574 3.48692 13.2153 4.24483C13.9922 5.02176 14.5509 5.93433 14.8912 6.90638" stroke="${GLYPH}" stroke-width="1.0625" stroke-linecap="round"/>
</svg>
`,
  `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.00098 2.33203L9.001 1.83203H9.00098V2.33203ZM15.667 8.99902L16.167 8.99905V8.99902H15.667ZM9.00098 15.665V16.165H9.001L9.00098 15.665ZM3.51465 15.3701L3.68123 15.8416L3.68145 15.8415L3.51465 15.3701ZM2.49316 14.3496L2.02169 14.1831L2.02164 14.1833L2.49316 14.3496ZM2.33398 8.99902H1.83398V8.99905L2.33398 8.99902ZM3.11207 12.5969L2.6406 12.4304L3.11207 12.5969ZM3.06795 12.04L3.51266 11.8114L3.06795 12.04ZM5.77193 14.8308L5.52928 15.268L5.77193 14.8308ZM5.19457 14.7756L5.02777 14.3043L5.19457 14.7756ZM9.00098 2.33203L9.00095 2.83203C12.4065 2.83219 15.167 5.5933 15.167 8.99902H15.667H16.167C16.167 5.04116 12.9589 1.83222 9.001 1.83203L9.00098 2.33203ZM15.667 8.99902L15.167 8.999C15.1668 12.4045 12.4065 15.1649 9.00095 15.165L9.00098 15.665L9.001 16.165C12.9588 16.1649 16.1668 12.9568 16.167 8.99905L15.667 8.99902ZM9.00098 15.665V15.165C7.9166 15.165 6.8992 14.8846 6.01458 14.3936L5.77193 14.8308L5.52928 15.268C6.55806 15.839 7.74192 16.165 9.00098 16.165V15.665ZM5.19457 14.7756L5.02777 14.3043L3.34785 14.8988L3.51465 15.3701L3.68145 15.8415L5.36137 15.247L5.19457 14.7756ZM3.51465 15.3701L3.34806 14.8987C3.11002 14.9828 2.88096 14.7533 2.96469 14.5159L2.49316 14.3496L2.02164 14.1833C1.65815 15.2138 2.6514 16.2055 3.68123 15.8416L3.51465 15.3701ZM2.49316 14.3496L2.96463 14.5161L3.58354 12.7633L3.11207 12.5969L2.6406 12.4304L2.02169 14.1831L2.49316 14.3496ZM3.06795 12.04L3.51266 11.8114C3.07941 10.9684 2.83403 10.0131 2.83398 8.999L2.33398 8.99902L1.83398 8.99905C1.83404 10.1764 2.1193 11.2879 2.62324 12.2685L3.06795 12.04ZM2.33398 8.99902H2.83398C2.83398 5.59327 5.59522 2.83203 9.00098 2.83203V2.33203V1.83203C5.04294 1.83203 1.83398 5.04098 1.83398 8.99902H2.33398ZM3.11207 12.5969L3.58354 12.7633C3.69796 12.4393 3.6586 12.0954 3.51266 11.8114L3.06795 12.04L2.62324 12.2685C2.65474 12.3298 2.65544 12.3884 2.6406 12.4304L3.11207 12.5969ZM5.77193 14.8308L6.01458 14.3936C5.72391 14.2323 5.36529 14.1848 5.02777 14.3043L5.19457 14.7756L5.36137 15.247C5.40508 15.2315 5.46636 15.233 5.52928 15.268L5.77193 14.8308Z" fill="${GLYPH}"/>
<circle cx="5.70052" cy="9.03255" r="0.833333" fill="${GLYPH}"/>
<circle cx="9.03255" cy="9.03255" r="0.833333" fill="${GLYPH}"/>
<circle cx="12.3665" cy="9.03255" r="0.833333" fill="${GLYPH}"/>
</svg>
`,
] as const;

function buildListingCountSvgs(glyph: string): string[] {
  return SVG_TEMPLATES.map((t) => t.split(GLYPH).join(glyph));
}

export const AdvertisementListingCountsRow = memo(function AdvertisementListingCountsRow({
  counts,
  layout = 'default',
}: AdvertisementListingCountsRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const svgs = useMemo(
    () => buildListingCountSvgs(theme.colors.advertisementListingStatGlyph),
    [theme.colors.advertisementListingStatGlyph],
  );

  if (layout === 'inactiveNoCalls') {
    return (
      <View style={styles.root}>
        <SymbolStatInline icon={svgs[1]} value={counts.likes} />
        <SymbolStatInline icon={svgs[0]} value={counts.views} />
        <SymbolStatInline icon={svgs[3]} value={counts.messages} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SymbolStatInline icon={svgs[0]} value={counts.views} />
      <SymbolStatInline icon={svgs[1]} value={counts.likes} />
      <SymbolStatInline icon={svgs[2]} value={counts.calls} />
      <SymbolStatInline icon={svgs[3]} value={counts.messages} />
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex:1,
    gap: s(10),
  },
});
