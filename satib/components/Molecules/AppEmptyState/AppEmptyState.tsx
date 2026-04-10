import { useTheme } from '@shopify/restyle';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { ms, s, vs } from '@/utils/scale';

import type { AppEmptyStateProps } from './AppEmptyState.types';

export const AppEmptyState = memo(function AppEmptyState({
  title,
  subtitle,
  mode = 'empty',
  testID,
  icon,
  illustration,
  containerStyle,
  action,
}: AppEmptyStateProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        iconWrap: { backgroundColor: colors.modalInlineSurface },
        icon: { color: colors.foregroundSubdued },
        title: { color: colors.foregroundRegular },
        subtitle: { color: colors.foregroundSubdued },
      }),
    [colors]
  );

  return (
    <View style={[styles.wrap, containerStyle]} testID={testID ?? `app-empty-state-${mode}`} accessibilityRole='summary'>
      {illustration ? (
        <View style={styles.illustrationSlot}>{illustration}</View>
      ) : icon ? (
        <View style={[styles.iconWrap, themed.iconWrap]}>
          <SymbolView name={icon} size={s(28)} tintColor={themed.icon.color} />
        </View>
      ) : null}

      <Typography variant='t' weight='semibold' style={[styles.title, themed.title]}>
        {title}
      </Typography>
      <Typography variant='caption' weight='regular' style={[styles.subtitle, themed.subtitle]}>
        {subtitle}
      </Typography>

      {action ? (
        <View style={styles.actionWrap}>
          <CtaButton
            label={action.label}
            onPress={action.onPress}
            testID={action.testID}
            variant={action.variant ?? 'primarySolid'}
            size='m'
          />
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(14),
    paddingHorizontal: s(8),
    minHeight: vs(50),
  },
  iconWrap: {
    width: s(72),
    height: vs(72),
    borderRadius: ms(18),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vs(18),
  },
  illustrationSlot: {
    marginBottom: vs(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: vs(8),
    fontSize: ms(18),
    lineHeight: ms(20),
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: s(220),
    fontSize: ms(14),
    lineHeight: ms(16),
  },
  actionWrap: {
    marginTop: vs(12),
    alignItems: 'center',
  },
});
