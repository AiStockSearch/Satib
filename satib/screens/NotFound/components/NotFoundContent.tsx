import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import { NotFoundCtaButton } from './NotFoundCtaButton';
import { NotFoundFooter } from './NotFoundFooter';
import { NotFoundHeader } from './NotFoundHeader';
import { NotFoundIllustration } from './NotFoundIllustration';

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
  return (
    <View style={styles.page} accessibilityLabel='not-found-screen'>
      <NotFoundHeader
        searchPlaceholder={props.searchPlaceholder}
        onPressMenu={props.onPressMenu}
        onPressNotifications={props.onPressNotifications}
      />

      <View style={styles.main}>
        <NotFoundIllustration />

        <Typography variant='h1' weight='semibold' family='inter' style={styles.title}>
          {props.title}
        </Typography>


        <Typography variant='body' weight='regular' family='inter' style={styles.subtitle}>
          {props.subtitle}
        </Typography>

        {props.errorMessage && (
          <Typography variant='caption' weight='regular' family='inter' style={styles.subtitle}>
            {props.errorMessage}
          </Typography>
        )}

        <NotFoundCtaButton ctaLabel={props.ctaLabel} onPressGoHome={props.onPressGoHome} />
      </View>

      <NotFoundFooter/>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#fff',
  },
  main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(16),
  },
  title: {
    color: '#232325',
    textAlign: 'center',
    marginBottom: vs(8),
  },
  subtitle: {
    color: '#969da3',
    textAlign: 'center',
    lineHeight: vs(22),
    fontSize: ms(14),
    marginBottom: vs(18),
  },
});

