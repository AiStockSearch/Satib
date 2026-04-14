import type React from 'react';
import type { FlatListProps, SectionListProps, StyleProp, ViewStyle } from 'react-native';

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

  /** Proxy props to list container (SectionList/FlatList). */
  contentContainerStyle?: StyleProp<ViewStyle>;
  stickySectionHeadersEnabled?: boolean;
  showsVerticalScrollIndicator?: boolean;
  initialNumToRender?: number;
  windowSize?: number;
  useFlatListMode?: boolean;

  /** Advanced: pass-through for rare cases. */
  onEndReached?: SectionListProps<BlockModel<K>>['onEndReached'] | FlatListProps<BlockModel<K>>['onEndReached'];
  onEndReachedThreshold?:
    | SectionListProps<BlockModel<K>>['onEndReachedThreshold']
    | FlatListProps<BlockModel<K>>['onEndReachedThreshold'];
};

