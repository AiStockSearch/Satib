import type { ReactNode } from 'react';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';

export type AppStateSurfaceStatus = 'content' | 'loading' | 'empty' | 'error';

export type AppStateSurfaceProps = {
  status: AppStateSurfaceStatus;
  title?: string;
  subtitle?: string;
  loadingTestID?: string;
  testID?: string;
  children?: ReactNode;
  retryAction?: {
    label: string;
    onPress: () => void;
    testID?: string;
    variant?: CtaButtonVariant;
  };
  illustration?: ReactNode;
};

