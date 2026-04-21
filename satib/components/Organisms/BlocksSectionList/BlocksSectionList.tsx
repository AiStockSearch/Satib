import { useLingui } from '@lingui/react';
import React, { memo, useCallback, useMemo } from 'react';
import { FlatList, SectionList } from 'react-native';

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
  useFlatListMode = false,
}: BlocksSectionListProps<K>) {
  const { i18n } = useLingui();
  const sections = useMemo((): Array<Section<K>> => [{ title: '', data: blocks }], [blocks]);
  const renderBlock = useCallback(
    ({ item }: { item: BlockModel<K> }) => {
      const renderer = renderers[item.kind];
      if (!renderer) {
        if (__DEV__) {
          console.warn(`[BlocksSectionList] Missing renderer for block kind "${item.kind}" (id: "${item.id}")`);
        }
        return null;
      }
      return renderer();
    },
    [renderers]
  );

  const keyExtractor = useCallback((item: BlockModel<K>) => item.id, []);
  const renderNoSectionHeader = useCallback(() => null, []);

  if (useFlatListMode) {
    return (
      <FlatList
        testID={testID}
        data={blocks}
        extraData={i18n.locale}
        keyExtractor={keyExtractor}
        renderItem={renderBlock}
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

  return (
    <SectionList
      testID={testID}
      sections={sections}
      extraData={i18n.locale}
      keyExtractor={keyExtractor}
      renderSectionHeader={renderNoSectionHeader}
      renderItem={renderBlock}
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

