/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PromotionAdSelectListItemProps = {
  title: string;
  checked: boolean;
  disabled: boolean;
  disabledReason?: string;
  testID?: string;
  onPress: () => void;
};

const GLYPH = '{{STROKE}}';
const CHECK_SVG_TEMPLATE = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3333 3.33333L5.66667 11L2.66667 8" stroke="${GLYPH}" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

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

  return (
    <Pressable
      testID={props.testID}
      onPress={props.onPress}
      disabled={props.disabled}
      accessibilityRole='checkbox'
      accessibilityState={{ disabled: props.disabled, checked: props.checked }}
      style={styles.row}
    >
      <View style={[styles.square, squareDynamic]}>
        {props.checked ? <SvgXml xml={checkSvg} /> : null}
      </View>
      <View style={styles.textCol}>
        <Typography weight='medium' style={styles.title} numberOfLines={1}>
          {props.title}
        </Typography>
        {props.disabledReason ? (
          <Typography variant='caption' style={styles.disabledReason} numberOfLines={2}>
            {props.disabledReason}
          </Typography>
        ) : null}
      </View>
    </Pressable>
  );
});

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: s(12),
      paddingVertical: vs(10),
      paddingHorizontal: s(16),
    },
    square: {
      width: s(18),
      height: s(18),
      borderRadius: ms(4),
      borderWidth: StyleSheet.hairlineWidth,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: vs(2),
    },
    textCol: {
      flex: 1,
      gap: vs(4),
    },
    title: {
      color: colors.foregroundRegular,
      fontSize: ms(14),
      lineHeight: vs(18),
    },
    disabledReason: {
      color: colors.foregroundSubdued,
    },
  });
}
