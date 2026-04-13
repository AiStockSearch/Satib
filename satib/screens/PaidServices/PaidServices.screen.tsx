import React, { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

import type { PaidServicesViewProps } from './PaidServices.types';

export const PaidServicesView = memo(function PaidServicesView({
  screenBg,
  title,
  stubMessage,
  onPressBack,
}: PaidServicesViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: screenBg },
        body: { color: theme.colors.foregroundSubdued },
      }),
    [screenBg, theme.colors.foregroundSubdued],
  );

  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-screen'>
      <AppHeader variant='light' title={title} canGoBack onPressBack={onPressBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Typography variant='body' style={[styles.stub, themed.body]}>
          {stubMessage}
        </Typography>
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    paddingBottom: vs(24),
  },
  stub: {
    textAlign: 'center',
  },
});
