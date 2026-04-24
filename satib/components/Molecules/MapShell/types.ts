import type React from 'react';

export type MapShellProps = {
  latitude: number;
  longitude: number;
  onPickCoordinate: (latitude: number, longitude: number) => void;
  marker?: React.ReactNode;
  onMarkerPress?: () => void;
  testID?: string;
  topOverlay?: React.ReactNode;
  bottomOverlay?: React.ReactNode;
  leftControls?: React.ReactNode;
  rightControls?: React.ReactNode;
  children?: React.ReactNode;
};
