import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { uiLogInfo } from '@/core/logger';
import { s, vs } from '@/utils/scale';

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  resetKey: number;
};

export class RealtyMapCrashBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    resetKey: 0,
  };

  public static getDerivedStateFromError(): Pick<State, 'hasError'> {
    return { hasError: true };
  }

  public componentDidCatch(error: unknown): void {
    uiLogInfo('realty_map.crash_boundary', {
      error: String(error),
    });
  }

  private readonly handleRetry = () => {
    this.setState((prevState) => ({
      hasError: false,
      resetKey: prevState.resetKey + 1,
    }));
  };

  public render() {
    if (this.state.hasError) {
      return (
        <View style={styles.fallback} testID='realty-map-crash-fallback'>
          <Typography weight='medium' style={styles.fallbackTitle}>
            Не удалось отрисовать карту
          </Typography>
          <Pressable onPress={this.handleRetry} style={styles.retryButton} testID='realty-map-crash-retry'>
            <Typography weight='medium' style={styles.retryLabel}>
              Повторить
            </Typography>
          </Pressable>
        </View>
      );
    }

    return <React.Fragment key={this.state.resetKey}>{this.props.children}</React.Fragment>;
  }
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: vs(12),
    backgroundColor: colorsConstants.mainColor.background,
    paddingHorizontal: s(20),
  },
  fallbackTitle: {
    textAlign: 'center',
    color: colorsConstants.mainColor.text,
  },
  retryButton: {
    borderRadius: s(10),
    backgroundColor: colorsConstants.footerLink.background,
    paddingHorizontal: s(14),
    paddingVertical: vs(8),
  },
  retryLabel: {
    color: colorsConstants.mainColor.text,
  },
});
