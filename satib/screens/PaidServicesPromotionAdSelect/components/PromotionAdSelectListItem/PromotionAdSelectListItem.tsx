/* eslint-disable lingui/no-unlocalized-strings */
import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { buildListingPriceTone, type ListingPriceKind, type ListingPriceToneKey } from '@/domain/listingDisplay';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PromotionAdSelectListItemProps = {
  title: string;
  checked: boolean;
  disabled: boolean;
  disabledReason?: string;
  testID?: string;
  images: string[];
  priceKind: ListingPriceKind;
  priceText: string;
  addressText: string;
  badgeText?: string;
  activityText: string;
  isPriceHighlighted: boolean;
  onPress: () => void;
};

const GLYPH = '{{STROKE}}';
const CHECK_SVG_TEMPLATE = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3333 3.33333L5.66667 11L2.66667 8" stroke="${GLYPH}" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

function getPriceModeLabel(kind: ListingPriceKind): string | null {
  if (kind === 'free') return 'Бесплатно';
  if (kind === 'exchange') return 'Обмен';
  if (kind === 'negotiable') return 'Договорная';
  return null;
}

function getPriceToneColor(toneKey: ListingPriceToneKey, colors: AppRestyleTheme['colors']): string {
  if (toneKey === 'highlight') return colors.promotionStatusCaution;
  if (toneKey === 'free') return colors.figmaSystemSuccess;
  if (toneKey === 'exchange') return colors.advertisementHeaderTitle;
  if (toneKey === 'negotiable') return colors.foregroundSubdued;
  return colors.foregroundRegular;
}

export const PromotionAdSelectListItem = memo(function PromotionAdSelectListItem(
  props: PromotionAdSelectListItemProps
) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const checkSvg = useMemo(
    () => CHECK_SVG_TEMPLATE.split(GLYPH).join(theme.colors.notificationCardSurface),
    [theme.colors.notificationCardSurface]
  );

  const squareDynamic = useMemo(() => {
    const borderColor = props.disabled
      ? theme.colors.borderSubtle
      : theme.colors.settingsRowSeparator;
    const bg = props.checked
      ? theme.colors.figmaSystemSuccess
      : theme.colors.notificationCardSurface;
    const opacity = props.disabled ? 0.5 : 1;
    return {
      borderColor,
      backgroundColor: bg,
      opacity,
    } as const;
  }, [
    props.checked,
    props.disabled,
    theme.colors.borderSubtle,
    theme.colors.figmaSystemSuccess,
    theme.colors.notificationCardSurface,
    theme.colors.settingsRowSeparator,
  ]);
  const titleDynamic = useMemo(
    () =>
      ({
        opacity: props.disabled ? 0.6 : 1,
      }) as const,
    [props.disabled]
  );
  const imageSources = useMemo(() => props.images.map((uri) => ({ uri })), [props.images]);
  const priceModeLabel = useMemo(() => getPriceModeLabel(props.priceKind), [props.priceKind]);
  const priceToneKey = useMemo(
    () =>
      buildListingPriceTone({
        kind: props.priceKind,
        isHighlighted: props.isPriceHighlighted,
      }),
    [props.isPriceHighlighted, props.priceKind]
  );
  const priceToneColor = useMemo(
    () => getPriceToneColor(priceToneKey, theme.colors),
    [priceToneKey, theme.colors]
  );
  const priceDynamic = useMemo(
    () =>
      ({
        color: priceToneColor,
      }) as const,
    [priceToneColor]
  );
  const priceModeChipDynamic = useMemo(
    () =>
      ({
        borderColor: priceToneColor,
      }) as const,
    [priceToneColor]
  );
  const priceModeChipTextDynamic = useMemo(
    () =>
      ({
        color: priceToneColor,
      }) as const,
    [priceToneColor]
  );

  return (
    <View style={[{ marginVertical: vs(8), borderBottomWidth: 1, borderBottomColor: theme.colors.advertisementCardImagePlaceholder, paddingBottom: vs(8) },
    props.disabled ? { opacity: 0.5 } : {}
    ]}>
      <View
        testID={props.testID}
        accessibilityRole='checkbox'
        accessibilityState={{ disabled: props.disabled, checked: props.checked }}
        style={styles.row}
      >
        <View style={{ gap: s(10), justifyContent: 'center' }}>
          <View style={styles.leftMedia}>
            <AppImage
              source={imageSources}
              containerStyle={styles.mediaImage}
              imageStyle={styles.mediaImage}
              contentFit='cover'
              borderRadius={ms(10)}
            />
          </View>
          <View style={[styles.badge, { position: 'absolute', top: vs(4), left: vs(4) }]}>
            <Typography weight='semibold' style={styles.activity}>
              {props.activityText}
            </Typography>
          </View>
        </View>
        <View style={styles.textCol}>
          {props.badgeText ? (
            <View style={styles.badge}>
              <Typography style={styles.badgeText} numberOfLines={1}>
                {props.badgeText}
              </Typography>
            </View>
          ) : null}
          <View style={{ flexDirection: 'row' }}>
            <Typography weight='regular' style={[styles.title, titleDynamic]}>
              {props.title}
            </Typography>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <Typography weight='bold' style={[styles.priceDefault, priceDynamic]}>
              {props.priceText}
            </Typography>
            {priceModeLabel ? (
              <View style={[styles.priceModeChip, priceModeChipDynamic]}>
                <Typography variant='caption' style={[styles.priceModeChipText, priceModeChipTextDynamic]}>
                  {priceModeLabel}
                </Typography>
              </View>
            ) : null}
          </View>
          <Typography variant='caption' style={styles.address}>
            {props.addressText}
          </Typography>
          {props.disabledReason ? (
            <Typography variant='caption' style={styles.disabledReason} numberOfLines={2}>
              {props.disabledReason}
            </Typography>
          ) : null}
        </View>
      </View>
      <Pressable
        onPress={props.onPress}
        disabled={props.disabled}
        accessibilityRole='checkbox'
        accessibilityState={{ disabled: props.disabled, checked: props.checked }}
        style={[styles.row, { alignItems: 'center', justifyContent: 'space-between' }]}>
        <View style={{ flexDirection: 'row' }}>
          <Typography weight='medium' style={[styles.activity, { color: theme.colors.advertisementHeaderTitle }]}> Выбрать объявление</Typography>
        </View>
        <View style={[styles.square, squareDynamic]}>
          {props.checked ? <SvgXml xml={checkSvg} /> : null}
        </View>
      </Pressable>
    </View>

  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: s(8),
      marginVertical: vs(8),
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
    },
    leftMedia: {
      width: s(92),
      height: s(92),
      borderRadius: ms(10),
      overflow: 'hidden',

    },
    mediaImage: {
      width: '100%',
      height: '100%',
    },
    square: {
      width: s(18),
      height: s(18),
      borderRadius: ms(4),
      borderWidth: StyleSheet.hairlineWidth,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textCol: {
      flex: 1,
      gap: vs(4),
    },
    badge: {
      alignSelf: 'flex-start',
      borderRadius: ms(999),
      backgroundColor: colors.settingsRowSeparator,
      paddingHorizontal: s(8),
      paddingVertical: vs(2),
    },
    badgeText: {
      color: colors.foregroundRegular,
      fontSize: ms(14),
      lineHeight: vs(16),
    },
    title: {
      color: colors.foregroundRegular,
      fontSize: ms(14),
      letterSpacing: -0.35,
      lineHeight: vs(16),
    },
    priceDefault: {
      color: colors.foregroundRegular,
      fontSize: ms(16),
      lineHeight: vs(18),
    },
    priceLabel: {
      color: colors.foregroundSubdued,
      fontSize: ms(11),
      lineHeight: vs(13),
    },
    priceModeChip: {
      marginLeft: s(6),
      borderRadius: ms(999),
      backgroundColor: colors.notificationCardSurface,
      borderWidth: StyleSheet.hairlineWidth,
      paddingHorizontal: s(6),
      paddingVertical: vs(2),
      alignSelf: 'center',
    },
    priceModeChipText: {
      color: colors.foregroundRegular,
      fontSize: ms(10),
      lineHeight: vs(12),
    },
    address: {
      color: colors.foregroundSubdued,
      fontSize: ms(12),
      lineHeight: vs(14),
      letterSpacing: -0.35,
    },
    activity: {
      color: colors.foregroundSubdued,
      fontSize: ms(10),
      lineHeight: vs(10),
      letterSpacing: -0.35,
    },
    disabledReason: {
      color: colors.foregroundSubdued,
    },
    checkboxCol: {
      width: s(24),
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
  });
}
