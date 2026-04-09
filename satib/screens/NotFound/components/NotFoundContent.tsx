import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { LegalFooter } from '@/components/Organisms/LegalFooter/LegalFooter';
import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import { NotFoundHeader } from '@/wrapper/AppHeader';
import { NotFoundIllustration } from './NotFoundIllustration';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type NotFoundContentProps = {
  errorMessage?: string;
  searchPlaceholder: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onPressGoHome: () => void;
  onPressMenu: () => void;
  onPressNotifications: () => void;
};

export function NotFoundContent(props: NotFoundContentProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        page: { backgroundColor: colors.staticInfoScreenCanvas },
        title: { color: colors.staticInfoTextPrimary },
        subtitle: { color: colors.staticInfoTextMuted },
      }),
    [colors]
  );
  return (
    <View style={[styles.page, themed.page, { paddingTop: insets.top }]} accessibilityLabel='not-found-screen'>
      <NotFoundHeader
        searchPlaceholder={props.searchPlaceholder}
        onPressMenu={props.onPressMenu}
        onPressNotifications={props.onPressNotifications}
      />
      <View style={styles.main}>
        <NotFoundIllustration />
        <View style={{ top: -vs(30) }}>
          <Typography variant='h1' weight='semibold' family='inter' style={[styles.title, themed.title]}>
            {props.title}
          </Typography>

          <Typography variant='body' weight='regular' family='inter' style={[styles.subtitle, themed.subtitle]}>
            {props.subtitle}
          </Typography>

          {props.errorMessage && (
            <Typography variant='caption' weight='regular' family='inter' style={[styles.subtitle, themed.subtitle]}>
              {props.errorMessage}
            </Typography>
          )}
        </View>
        <CtaButton
          flex
          label={props.ctaLabel}
          onPress={props.onPressGoHome}
          testID='not-found-go-home-button'
          variant='primarySolid'
          size='m'
        />
      </View>

      <LegalFooter />
    </View>
  );
}

const HEIGHT = Dimensions.get('window').height;

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  main: {
    flex: 1,
    height: HEIGHT*0.7,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(16),
  },
  title: {
    textAlign: 'center',
    marginBottom: vs(8),
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: vs(22),
    fontSize: ms(14),
    marginBottom: vs(18),
  },
});

