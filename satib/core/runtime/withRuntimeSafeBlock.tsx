import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { uiLogError } from '@/core/logger';

type RuntimeSafeBlockOptions = {
  blockName: string;
  fallbackText?: string;
};

type RuntimeBlockBoundaryProps = {
  children: React.ReactNode;
  onError: (error: Error, info: React.ErrorInfo) => void;
  fallbackRender: (error: Error) => React.ReactNode;
};

type RuntimeBlockBoundaryState = {
  error: Error | null;
};

class RuntimeBlockBoundary extends React.Component<
  RuntimeBlockBoundaryProps,
  RuntimeBlockBoundaryState
> {
  public state: RuntimeBlockBoundaryState = { error: null };

  public static getDerivedStateFromError(error: Error): RuntimeBlockBoundaryState {
    return { error };
  }

  public componentDidCatch(error: Error, info: React.ErrorInfo): void {
    this.props.onError(error, info);
  }

  public render(): React.ReactNode {
    if (this.state.error) {
      return this.props.fallbackRender(this.state.error);
    }
    return this.props.children;
  }
}

export function withRuntimeSafeBlock<P>(
  BlockComponent: React.ComponentType<P>,
  options: RuntimeSafeBlockOptions
): React.ComponentType<P> {
  const WrappedBlock: React.FC<P> = (props: P) => {
    const onError = React.useCallback(
      (error: Error, info: React.ErrorInfo) => {
        uiLogError('ui.block_runtime_crash', {
          blockName: options.blockName,
          message: error.message,
          stack: error.stack,
          componentStack: info.componentStack,
        });
      },
      [options.blockName]
    );

    return (
      <RuntimeBlockBoundary
        onError={onError}
        fallbackRender={(error) => (
          <View style={styles.fallbackRoot} testID={`runtime-safe-block-fallback-${options.blockName}`}>
            <Text style={styles.fallbackText}>
              {options.fallbackText ?? `${options.blockName} crashed: ${error.message}`}
            </Text>
          </View>
        )}
      >
        {React.createElement(BlockComponent as React.ComponentType<any>, props as any)}
      </RuntimeBlockBoundary>
    );
  };

  WrappedBlock.displayName = `WithRuntimeSafeBlock(${options.blockName})`;
  return WrappedBlock;
}

const styles = StyleSheet.create({
  fallbackRoot: {
    minHeight: 24,
    justifyContent: 'center',
  },
  fallbackText: {
    fontSize: 12,
  },
});
