import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

const GLYPH = '{{GLYPH}}';

const SVG_CLOCK = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.5625 9.9375C15.5625 13.56 12.6225 16.5 9 16.5C5.3775 16.5 2.4375 13.56 2.4375 9.9375C2.4375 6.315 5.3775 3.375 9 3.375C12.6225 3.375 15.5625 6.315 15.5625 9.9375Z" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9 6V9.75" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.75 1.5H11.25" stroke="${GLYPH}" stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const SVG_PAUSE = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.75 3.75H5.25C4.83579 3.75 4.5 4.08579 4.5 4.5V13.5C4.5 13.9142 4.83579 14.25 5.25 14.25H6.75C7.16421 14.25 7.5 13.9142 7.5 13.5V4.5C7.5 4.08579 7.16421 3.75 6.75 3.75Z" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.75 3.75H11.25C10.8358 3.75 10.5 4.08579 10.5 4.5V13.5C10.5 13.9142 10.8358 14.25 11.25 14.25H12.75C13.1642 14.25 13.5 13.9142 13.5 13.5V4.5C13.5 4.08579 13.1642 3.75 12.75 3.75Z" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const SVG_WARNING = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.99999 6.75V9.75" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.99999 12.0075H9.00749" stroke="${GLYPH}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.72124 2.6475L1.59624 13.5C1.31374 14.0025 1.66874 14.625 2.24374 14.625H15.4937C16.0687 14.625 16.4237 14.0025 16.1412 13.5L10.0162 2.6475C9.73124 2.145 9.26874 2.145 7.72124 2.6475Z" stroke="${GLYPH}" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const SVG_BOLT = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.3615 7.81584C10.2787 7.81584 10.2115 7.74868 10.2115 7.66584V1.95288C10.2115 1.80843 10.0274 1.74745 9.94119 1.86333L4.19558 9.58531C4.01151 9.8327 4.18808 10.1842 4.49644 10.1842H7.63847C7.72131 10.1842 7.78847 10.2513 7.78847 10.3342V16.0471C7.78847 16.1916 7.97259 16.2525 8.05881 16.1367L13.8044 8.41469C13.9885 8.1673 13.8119 7.81584 13.5036 7.81584H10.3615Z" stroke="${GLYPH}" stroke-width="1.125"/>
</svg>`;

function createSectionStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    boxMuted: {
      marginTop: vs(12),
      paddingVertical: vs(4),
      paddingHorizontal: vs(8),
      borderRadius: vs(4),
      borderLeftWidth: 2,
      borderLeftColor: colors.advertisementStatusHintLeftBorder,
    },
    boxSuccess: {
      marginTop: vs(12),
      paddingVertical: vs(4),
      paddingHorizontal: vs(8),
      borderRadius: vs(4),
      borderLeftWidth: 2,
      borderLeftColor: colors.advertisementStatusBadgeActive,
    },
    boxDanger: {
      marginTop: vs(12),
      paddingVertical: vs(4),
      paddingHorizontal: vs(8),
      borderRadius: vs(4),
      borderLeftWidth: 2,
      borderLeftColor: colors.promotionStatusInsufficient,
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: s(4) },
    hintRow: { flexDirection: 'row', alignItems: 'center', gap: s(4), marginTop: vs(6) },
    textSuccess: { color: colors.advertisementStatusBadgeActive, fontSize: s(12), lineHeight: vs(14) },
    textMuted: { color: colors.advertisementListItemSecondary, fontSize: s(12), lineHeight: vs(14) },
    textMutedMain: { color: colors.advertisementListItemStatusCopy, fontSize: s(12), lineHeight: vs(14) },
    textDanger: { color: colors.promotionStatusInsufficient, fontSize: s(12), lineHeight: vs(14) },
    textPromotion: { color: colors.promotionStatusCaution, fontSize: s(12), lineHeight: vs(14) },
    hintMuted: { marginTop: vs(4), color: colors.advertisementListItemSecondary, fontSize: s(12), lineHeight: vs(14) },
  });
}

export type AdvertisementCardStatusSectionProps = {
  item: AdvertisementItemModel;
};

export const AdvertisementCardStatusSection = memo(function AdvertisementCardStatusSection({
  item,
}: AdvertisementCardStatusSectionProps) {
  const theme = useTheme<AppRestyleTheme>();
  const { colors } = theme;
  const styles = useMemo(() => createSectionStyles(colors), [colors]);

  const successStroke = colors.advertisementStatusBadgeActive;
  const mutedStroke = colors.advertisementListStatusIconStroke;
  const dangerStroke = colors.promotionStatusInsufficient;
  const promotionStroke = colors.promotionStatusCaution;

  const clockOk = useMemo(() => SVG_CLOCK.split(GLYPH).join(successStroke), [successStroke]);
  const clockMuted = useMemo(() => SVG_CLOCK.split(GLYPH).join(mutedStroke), [mutedStroke]);
  const pauseMuted = useMemo(() => SVG_PAUSE.split(GLYPH).join(mutedStroke), [mutedStroke]);
  const warnDanger = useMemo(() => SVG_WARNING.split(GLYPH).join(dangerStroke), [dangerStroke]);
  const boltPromotion = useMemo(() => SVG_BOLT.split(GLYPH).join(promotionStroke), [promotionStroke]);

  switch (item.status) {
    case 'active':
      return (
        <View style={styles.boxSuccess}>
          <View style={styles.row}>
            <SvgXml xml={clockOk} width={18} height={18} />
            <Typography numberOfLines={2} weight='medium' family='inter' style={styles.textSuccess}>
              {item.statusText}
            </Typography>
          </View>
        </View>
      );
    case 'advertised':
      return (
        <View style={styles.boxSuccess}>
          <View style={styles.row}>
            <SvgXml xml={clockOk} width={18} height={18} />
            <Typography numberOfLines={2} weight='medium' family='inter' style={styles.textSuccess}>
              {item.statusText}
            </Typography>
          </View>
          {item.statusHint ? (
            <View style={styles.hintRow}>
              <SvgXml xml={boltPromotion} width={18} height={18} />
              <Typography numberOfLines={2} weight='medium' family='inter' style={styles.textPromotion}>
                {item.statusHint}
              </Typography>
            </View>
          ) : null}
        </View>
      );
    case 'moderation':
      return (
        <View style={styles.boxMuted}>
          <View style={styles.row}>
            <SvgXml xml={clockMuted} width={18} height={18} />
            <Typography numberOfLines={2} weight='medium' family='inter' style={styles.textMutedMain}>
              {item.statusText}
            </Typography>
          </View>
          {item.statusHint ? (
            <Typography numberOfLines={2} weight='light' family='inter' style={styles.hintMuted}>
              {item.statusHint}
            </Typography>
          ) : null}
        </View>
      );
    case 'inactive':
      return (
        <View style={styles.boxMuted}>
          <View style={styles.row}>
            <SvgXml xml={pauseMuted} width={18} height={18} />
            <Typography numberOfLines={2} weight='medium' family='inter' style={styles.textMutedMain}>
              {item.statusText}
            </Typography>
          </View>
          {item.statusHint ? (
            <Typography numberOfLines={2} weight='light' family='inter' style={styles.hintMuted}>
              {item.statusHint}
            </Typography>
          ) : null}
        </View>
      );
    case 'withdrawn':
      return (
        <View style={styles.boxDanger}>
          <View style={styles.row}>
            <SvgXml xml={warnDanger} width={18} height={18} />
            <Typography numberOfLines={2} weight='medium' family='inter' style={styles.textDanger}>
              {item.statusText}
            </Typography>
          </View>
          {item.statusHint ? (
            <Typography numberOfLines={2} weight='light' family='inter' style={styles.hintMuted}>
              {item.statusHint}
            </Typography>
          ) : null}
        </View>
      );
    default:
      return null;
  }
});
