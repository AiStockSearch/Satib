import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

import type { ModalHeaderProps } from './types';

const DEFAULT_CLOSE_LABEL = 'Закрыть';

export function ModalAppHeader({
  title,
  subtitle,
  titleEmphasis = 'default',
  showCloseButton = true,
  closeLabel = DEFAULT_CLOSE_LABEL,
  closeButtonVariant = 'label',
  onClose,
  testIDPrefix,
  closeButtonTestID,
}: ModalHeaderProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = React.useMemo(
    () =>
      StyleSheet.create({
        container: {
          width: '100%',
          marginBottom: vs(10),
          paddingTop: vs(2),
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: s(8),
        },
        closeButton: {
          marginLeft: s(8),
          paddingHorizontal: s(4),
          paddingVertical: vs(4),
        },
        closeText: {
          color: colorsConstants.external.text,
          fontSize: ms(12),
        },
        closeIconWrap: {
          paddingHorizontal: s(4),
          paddingVertical: vs(4),
        },
        title: {
          color: colorsConstants.mainColor.text,
          fontSize: titleEmphasis === 'subdued' ? ms(15) : ms(18),
          flex: 1,
        },
        subtitle: {
          marginTop: vs(4),
          color: colorsConstants.mainColor.text,
          fontSize: ms(13),
        },
      }),
    [theme.colors, titleEmphasis],
  );

  const closeVisible = showCloseButton && typeof onClose === 'function';

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Typography weight={titleEmphasis === 'subdued' ? 'semibold' : 'bold'} style={styles.title}>
          {title}
        </Typography>
        {closeVisible ? (
          <Pressable
            testID={closeButtonTestID ?? (testIDPrefix ? `${testIDPrefix}-close-button` : undefined)}
            hitSlop={12}
            style={closeButtonVariant === 'icon' ? styles.closeIconWrap : styles.closeButton}
            onPress={onClose}
            accessibilityLabel={closeButtonVariant === 'icon' ? closeLabel : undefined}
          >
            {closeButtonVariant === 'icon' ? (
              <SymbolView name={'xmark' as any} size={18} tintColor={theme.colors.modalTitleText} />
            ) : (
              <Typography variant='body' weight='semibold' style={styles.closeText}>
                {closeLabel}
              </Typography>
            )}
          </Pressable>
        ) : null}
      </View>
      {subtitle ? (
        <Typography style={styles.subtitle}>
          {subtitle}
        </Typography>
      ) : null}
    </View>
  );
}
