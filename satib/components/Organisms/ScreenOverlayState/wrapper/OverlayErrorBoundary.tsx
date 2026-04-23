import React from 'react';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';

type OverlayErrorBoundaryProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
};

type OverlayErrorBoundaryState = {
  hasError: boolean;
};

export class OverlayErrorBoundary extends React.Component<
  OverlayErrorBoundaryProps,
  OverlayErrorBoundaryState
> {
  public state: OverlayErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): OverlayErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.props.onError?.(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <AppStateSurface
            status='error'
            title='Что-то пошло не так'
            subtitle='Попробуйте обновить экран'
            testID='screen-overlay-boundary-error'
          />
        )
      );
    }

    return this.props.children;
  }
}