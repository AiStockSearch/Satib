import type { ReactNode } from 'react';
import type { ImageSourcePropType } from 'react-native';

export type RoundedThumbnailProps = {
  source: ImageSourcePropType;
  width: number;
  height: number;
  borderRadius: number;
  children?: ReactNode;
  testID?: string;
};
