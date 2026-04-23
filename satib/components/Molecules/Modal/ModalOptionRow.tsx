import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { ModalOptionItem } from './types';
import { colors as colorsConstants } from '@/constants/Colors';

type ModalOptionRowProps = {
  item: ModalOptionItem;
  onPress: (id: string) => void;
  testID?: string;
  chevron?: boolean;
  /** false — прозрачный фон строки (например, поверх modalRowSelectedWash). */
  opaqueSurface?: boolean;
};

type ThemedOptionStyles = ReturnType<typeof buildOptionStyles>;

function buildOptionStyles(colors: AppRestyleTheme['colors'], opaqueSurface: boolean) {
  const onSelectedWash = !opaqueSurface;
  return StyleSheet.create({
    row: {
      minHeight: vs(38),
      borderRadius: opaqueSurface ? ms(8) : 0,
      backgroundColor: opaqueSurface ? colorsConstants.footerLink.background : 'transparent',
      paddingHorizontal: s(14),
      margin: opaqueSurface ? vs(1) : 0,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(10),
    },
    rowDisabled: {
      opacity: 0.55,
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
      flex: 1,
    },
    textBlock: {
      flex: 1,
    },
    label: {
      color: onSelectedWash ? colorsConstants.mainColor.text : colorsConstants.mainColor.text,
      fontSize: ms(14),
    },
    subtitle: {
      marginTop: vs(2),
      color: onSelectedWash ? colorsConstants.mainColor.text : colorsConstants.mainColor.text,
      fontSize: ms(12),
    },
    destructiveLabel: {
      color: colors.modalDestructiveText,
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
    },
    trailingText: {
      color: onSelectedWash ? colorsConstants.mainColor.text : colorsConstants.mainColor.text,
      fontSize: ms(14),
      lineHeight: ms(20),
    },
    chevron: {
      color: onSelectedWash ? colorsConstants.mainColor.text : colorsConstants.mainColor.text,
      fontSize: ms(20),
      top: vs(1),
      lineHeight: ms(20),
    },
    leadingWrap: {
      alignItems: 'center',
      justifyContent: 'center',
      width: s(22),
      height: s(22),
    },
    leadingImage: {
      width: s(32),
      height: s(32),
      borderRadius: ms(8),
      resizeMode: 'cover',
    },
    leadingAvatar: {
      width: s(32),
      height: s(32),
      borderRadius: s(16),
      resizeMode: 'contain',
    },
    avatarFallback: {
      width: s(32),
      height: s(32),
      borderRadius: s(16),
      backgroundColor: colorsConstants.mainColor.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarFallbackText: {
      color: colorsConstants.mainColor.text,
      fontSize: ms(11),
    },
  });
}

function renderLeading(item: ModalOptionItem, st: ThemedOptionStyles) {
  if (!item.leading || item.leading.type === 'none') return null;
  if (item.leading.type === 'icon') return <View style={st.leadingWrap}>{item.leading.icon}</View>;
  if (item.leading.type === 'image') {
    return <AppImage source={item.leading.image} containerStyle={st.leadingImage} imageStyle={st.leadingImage} contentFit='cover' />;
  }
  if (item.leading.type === 'avatar') {
    if (item.leading.avatarImage) {
      return <AppImage source={item.leading.avatarImage} containerStyle={st.leadingAvatar} imageStyle={st.leadingAvatar} contentFit='cover' />;
    }
    return (
      <View style={st.avatarFallback}>
        <Typography weight='bold' style={st.avatarFallbackText}>
          {item.leading.avatarText ?? '?'}
        </Typography>
      </View>
    );
  }
  return null;
}

export function ModalOptionRow({ item, onPress, testID, chevron = true, opaqueSurface = true }: ModalOptionRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(() => buildOptionStyles(theme.colors, opaqueSurface), [opaqueSurface, theme.colors]);
  const trailingText = item.trailingText ?? (typeof item.trailingCount === 'number' ? String(item.trailingCount) : undefined);
  const trailingNumber = trailingText != null ? Number(trailingText) : undefined;
  const trailingIsNumber = trailingNumber != null && Number.isFinite(trailingNumber);

  let disabled = item.disabled;
  if (trailingIsNumber && trailingNumber === 0 && !item.suppressZeroCountDisabled) {
    disabled = true;
  }

  return (
    <TouchableOpacity
      testID={testID}
      disabled={disabled}
      onPress={() => onPress(item.id)}
      style={[styles.row, disabled ? styles.rowDisabled : null]}
    >
      <View style={styles.left}>
        {renderLeading(item, styles)}
        <View style={styles.textBlock}>
          <Typography
            weight='medium'
            style={[styles.label, item.destructive ? styles.destructiveLabel : null]}
            numberOfLines={1}
          >
            {item.label}
          </Typography>
          {item.subtitle ? (
            <Typography weight='bold' style={styles.subtitle} numberOfLines={1}>
              {item.subtitle}
            </Typography>
          ) : null}
        </View>
      </View>

      <View style={styles.right}>
        {trailingText ? (
          trailingIsNumber ? (
            trailingNumber > 0 || item.suppressZeroCountDisabled ? (
              <Typography weight='regular' style={styles.trailingText}>
                {trailingText}
              </Typography>
            ) : null
          ) : (
            <Typography weight='regular' style={styles.trailingText}>
              {trailingText}
            </Typography>
          )
        ) : null}
        {chevron ? <Typography weight='medium' style={styles.chevron}>›</Typography> : null}
      </View>
    </TouchableOpacity>
  );
}
