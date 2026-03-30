import type React from 'react';
import type { SectionListProps, StyleProp, ViewStyle } from 'react-native';

export type BlockModel<K extends string> = {
  id: string;
  kind: K;
};

export type BlocksSectionListRenderers<K extends string> = Record<K, () => React.ReactElement | null>;

export type BlocksSectionListProps<K extends string> = {
  testID?: string;
  blocks: Array<BlockModel<K>>;
  renderers: BlocksSectionListRenderers<K>;

  /** Optional slots. */
  listHeader?: React.ReactElement | null;
  listFooter?: React.ReactElement | null;

  /** Proxy props to SectionList. */
  contentContainerStyle?: StyleProp<ViewStyle>;
  stickySectionHeadersEnabled?: boolean;
  showsVerticalScrollIndicator?: boolean;
  initialNumToRender?: number;
  windowSize?: number;

  /** Advanced: pass-through for rare cases. */
  onEndReached?: SectionListProps<BlockModel<K>>['onEndReached'];
  onEndReachedThreshold?: SectionListProps<BlockModel<K>>['onEndReachedThreshold'];
};

