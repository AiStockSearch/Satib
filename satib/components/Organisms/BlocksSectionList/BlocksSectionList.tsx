import { useLingui } from '@lingui/react';
import React, { memo, useMemo } from 'react';
import { SectionList } from 'react-native';

import type { BlockModel, BlocksSectionListProps } from './BlocksSectionList.types';

type Section<K extends string> = { title: string; data: Array<BlockModel<K>> };

function BlocksSectionListInner<K extends string>({
  testID,
  blocks,
  renderers,
  listHeader,
  listFooter,
  contentContainerStyle,
  stickySectionHeadersEnabled = false,
  showsVerticalScrollIndicator = false,
  initialNumToRender,
  windowSize,
  onEndReached,
  onEndReachedThreshold,
}: BlocksSectionListProps<K>) {
  const { i18n } = useLingui();
  const sections = useMemo((): Array<Section<K>> => [{ title: '', data: blocks }], [blocks]);

  return (
    <SectionList
      testID={testID}
      sections={sections}
      extraData={i18n.locale}
      keyExtractor={(item) => item.id}
      renderSectionHeader={() => null}
      renderItem={({ item }) => renderers[item.kind]?.() ?? null}
      stickySectionHeadersEnabled={stickySectionHeadersEnabled}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      initialNumToRender={initialNumToRender}
      windowSize={windowSize}
      contentContainerStyle={contentContainerStyle}
      ItemSeparatorComponent={null}
      ListHeaderComponent={listHeader ?? null}
      ListFooterComponent={listFooter ?? null}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
    />
  );
}

export const BlocksSectionList = memo(BlocksSectionListInner) as <K extends string>(
  props: BlocksSectionListProps<K>
) => React.ReactElement;

