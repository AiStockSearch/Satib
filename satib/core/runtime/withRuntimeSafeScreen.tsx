import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { uiLogError } from '@/core/logger';
import { ms } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

type RuntimeSafeOptions = {
  screenName: string;
  showAlert?: boolean;
  fallbackTitle?: string;
  alertTitle?: string;
  alertOkLabel?: string;
  retryLabel?: string;
  onRetry?: () => void;
};

type RuntimeFallbackProps = {
  error: Error;
  onRetryPress: () => void;
  options: RuntimeSafeOptions;
};

type RuntimeBoundaryProps = {
  children: React.ReactNode;
  onError: (error: Error, info: React.ErrorInfo) => void;
  fallbackRender: (error: Error, retry: () => void) => React.ReactNode;
};

type RuntimeBoundaryState = {
  error: Error | null;
};

class RuntimeErrorBoundary extends React.Component<RuntimeBoundaryProps, RuntimeBoundaryState> {
  public state: RuntimeBoundaryState = {
    error: null,
  };

  public static getDerivedStateFromError(error: Error): RuntimeBoundaryState {
    return { error };
  }

  public componentDidCatch(error: Error, info: React.ErrorInfo): void {
    this.props.onError(error, info);
  }

  private retry = (): void => {
    this.setState({ error: null });
  };

  public render(): React.ReactNode {
    if (this.state.error) {
      return this.props.fallbackRender(this.state.error, this.retry);
    }

    return this.props.children;
  }
}

function RuntimeFallback({ error, onRetryPress, options }: RuntimeFallbackProps) {
  React.useEffect(() => {
    if (!options.showAlert) return;

    Alert.alert(options.alertTitle ?? 'Runtime error', error.message, [
      {
        text: options.alertOkLabel ?? 'OK',
        onPress: onRetryPress,
      },
    ]);
  }, [error.message, onRetryPress, options.alertOkLabel, options.alertTitle, options.showAlert]);

  return (
    <View style={styles.root} testID='runtime-safe-fallback-root'>
      <ScrollView
        contentContainerStyle={styles.fallbackScrollContent}
        testID='runtime-safe-fallback-scroll'
      >
        <Text style={styles.fallbackTitle}>{options.fallbackTitle ?? 'Runtime error'}</Text>
        <Text style={styles.fallbackErrorText}>{error.message}</Text>
      </ScrollView>
      <Pressable style={styles.retryButton} onPress={onRetryPress} testID='runtime-safe-retry-button'>
        <Text style={styles.retryLabel}>{options.retryLabel ?? 'Retry'}</Text>
      </Pressable>
    </View>
  );
}

export function withRuntimeSafeScreen<P>(
  ScreenComponent: React.ComponentType<P>,
  options: RuntimeSafeOptions
): React.ComponentType<P> {
  const WrappedScreen: React.FC<P> = (props: P) => {
    const [retryTick, setRetryTick] = React.useState(0);

    const handleRetry = React.useCallback(() => {
      options.onRetry?.();
      setRetryTick((current) => current + 1);
    }, [options]);

    const handleError = React.useCallback(
      (error: Error, info: React.ErrorInfo) => {
        uiLogError('screen.runtime_crash', {
          screenName: options.screenName,
          message: error.message,
          stack: error.stack,
          componentStack: info.componentStack,
          retryTick,
        });
      },
      [options.screenName, retryTick]
    );

    return (
      <RuntimeErrorBoundary
        key={retryTick}
        onError={handleError}
        fallbackRender={(error, resetBoundary) => (
          <RuntimeFallback
            error={error}
            options={options}
            onRetryPress={() => {
              handleRetry();
              resetBoundary();
            }}
          />
        )}
      >
        {React.createElement(ScreenComponent as React.ComponentType<any>, props as any)}
      </RuntimeErrorBoundary>
    );
  };

  WrappedScreen.displayName = `WithRuntimeSafeScreen(${options.screenName})`;
  return WrappedScreen;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  fallbackScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 12,
  },
  fallbackTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  fallbackErrorText: {
    fontSize: 14,
  },
  retryButton: {
    margin: 16,
    borderRadius: 10,
    backgroundColor: '#1F7AE0',
    paddingVertical: 12,
    alignItems: 'center',
  },
  retryLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
