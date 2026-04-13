import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPromotionPreviewReelsPaint = {
  scrimBackgroundColor: string;
  onImageText: string;
  avatarFallbackBg: string;
  avatarFallbackText: string;
  urgentBadgeBg: string;
  urgentBadgeText: string;
};

export function createPaidServicesPromotionPreviewReelsStyles(paint: PaidServicesPromotionPreviewReelsPaint) {
  return StyleSheet.create({
    root: {
      width: '100%',
      aspectRatio: 9 / 16,
      borderRadius: ms(14),
      overflow: 'hidden',
      backgroundColor: paint.avatarFallbackBg,
    },
    image: {
      ...StyleSheet.absoluteFillObject,
    },
    urgentBadge: {
      position: 'absolute',
      top: s(10),
      left: s(10),
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      borderRadius: ms(8),
      backgroundColor: paint.urgentBadgeBg,
      maxWidth: '80%',
    },
    urgentBadgeText: {
      color: paint.urgentBadgeText,
      fontSize: ms(11),
      lineHeight: vs(14),
    },
    rightRail: {
      position: 'absolute',
      right: s(8),
      top: vs(48),
      alignItems: 'center',
      gap: vs(14),
    },
    railStack: {
      alignItems: 'center',
      gap: vs(4),
    },
    railLabel: {
      color: paint.onImageText,
      fontSize: ms(11),
      lineHeight: vs(13),
    },
    bottomBand: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: s(10),
      paddingTop: vs(16),
      paddingBottom: vs(10),
      backgroundColor: paint.scrimBackgroundColor,
    },
    bottomRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: s(10),
    },
    avatar: {
      width: s(32),
      height: s(32),
      borderRadius: s(16),
      backgroundColor: paint.avatarFallbackBg,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: s(1),
      borderColor: paint.onImageText,
    },
    avatarLetter: {
      color: paint.avatarFallbackText,
      fontSize: ms(14),
      lineHeight: vs(16),
    },
    metaCol: {
      flex: 1,
      minWidth: 0,
      gap: vs(4),
    },
    username: {
      color: paint.onImageText,
      fontSize: ms(13),
      lineHeight: vs(16),
    },
    date: {
      color: paint.onImageText,
      fontSize: ms(11),
      lineHeight: vs(14),
    },
    description: {
      color: paint.onImageText,
      fontSize: ms(12),
      lineHeight: vs(16),
    },
  });
}
