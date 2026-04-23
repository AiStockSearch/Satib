import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  collectNodesInSubtree,
  getCategoryOptionsForPrefix,
  nodeIsLeaf,
  type ListingWizardCategorySegment,
} from '@/features/listing-wizard';

import { CategoryTreeSearchModalScreen } from './CategoryTreeSearchModal.screen';
import type { CategoryTreeSearchModalProps, CategoryTreeSearchRow } from './CategoryTreeSearchModal.types';
import { DEFAULT_TEST_ID_PREFIX, prefixKey, matchesLocalQuery, pathKey } from './utils';

export function CategoryTreeSearchModalConnected({
  visible,
  onClose,
  title,
  closeLabel: closeLabelProp,
  searchPlaceholder: searchPlaceholderProp,
  categoryTreeRoot,
  initialPrefix,
  searchRootChildrenOnly = false,
  completeOn,
  onPickComplete,
  treeLoading = false,
  errorText,
  onRetry,
  testIDPrefix = DEFAULT_TEST_ID_PREFIX,
  searchInputTestID,
  selectionClearLabel,
  onSelectionClear,
}: CategoryTreeSearchModalProps) {
  const [pickerPrefix, setPickerPrefix] = useState<ListingWizardCategorySegment[]>(initialPrefix);
  const [query, setQuery] = useState('');

  const ik = prefixKey(initialPrefix);
  useEffect(() => {
    if (visible) {
      setPickerPrefix([...initialPrefix]);
      setQuery('');
    }
  }, [visible, ik, initialPrefix]);

  const searchActive = query.trim().length > 0;
  const normalizedQuery = query.trim().toLowerCase();

  const subtreeNodes = useMemo(() => {
    if (!categoryTreeRoot) {
      return [];
    }
    return collectNodesInSubtree(categoryTreeRoot, initialPrefix);
  }, [categoryTreeRoot, initialPrefix]);

  const searchRows = useMemo(() => {
    if (!searchActive || !categoryTreeRoot) {
      return { rows: [] as CategoryTreeSearchRow[], idToPath: new Map<string, ListingWizardCategorySegment[]>() };
    }
    const filtered = subtreeNodes
      .filter(({ node, path }) => {
        if (searchRootChildrenOnly && initialPrefix.length === 0 && path.length !== 1) {
          return false;
        }
        return matchesLocalQuery(node, path, normalizedQuery);
      })
      .sort((a, b) =>
        (a.node.title || a.node.id).localeCompare(b.node.title || b.node.id, undefined, {
          sensitivity: 'base',
        }),
      );

    const idToPath = new Map<string, ListingWizardCategorySegment[]>();
    const rows: CategoryTreeSearchRow[] = filtered.map(({ node, path }) => {
      const id = pathKey(path);
      idToPath.set(id, path);
      const parentTrail = path.length > 1 ? path.slice(0, -1).map((p) => p.title || p.id).join(' › ') : undefined;
      return {
        id,
        label: node.title || node.id,
        subtitle: parentTrail,
        showChevron: !nodeIsLeaf(node),
        keywords: [...path.map((p) => p.title), node.title],
      };
    });
    return { rows, idToPath };
  }, [categoryTreeRoot, initialPrefix.length, normalizedQuery, searchActive, searchRootChildrenOnly, subtreeNodes]);

  const drillOptions = useMemo(() => {
    if (!categoryTreeRoot || searchActive) {
      return [];
    }
    return getCategoryOptionsForPrefix(categoryTreeRoot, pickerPrefix);
  }, [categoryTreeRoot, pickerPrefix, searchActive]);

  const drillRows = useMemo((): CategoryTreeSearchRow[] => {
    return drillOptions.map((node) => ({
      id: node.id,
      label: node.title || node.id,
      showChevron: !nodeIsLeaf(node),
    }));
  }, [drillOptions]);

  const rows = searchActive ? searchRows.rows : drillRows;

  const searchIdToPath = searchRows.idToPath;

  const handleHeaderClose = useCallback(() => {
    if (query.trim().length > 0) {
      setQuery('');
      return;
    }
    if (pickerPrefix.length > initialPrefix.length) {
      setPickerPrefix((p) => p.slice(0, -1));
      return;
    }
    onClose();
  }, [initialPrefix.length, onClose, pickerPrefix.length, query]);

  const handleItemPress = useCallback(
    (id: string) => {
      if (!categoryTreeRoot) {
        return;
      }
      if (searchActive) {
        const path = searchIdToPath.get(id);
        if (!path?.length) {
          return;
        }
        const entry = subtreeNodes.find((x) => pathKey(x.path) === id);
        const lastNode = entry?.node;
        if (!lastNode) {
          return;
        }
        if (completeOn === 'any' || nodeIsLeaf(lastNode)) {
          onPickComplete(path);
          return;
        }
        setPickerPrefix(path);
        setQuery('');
        return;
      }

      const node = drillOptions.find((n) => n.id === id);
      if (!node) {
        return;
      }
      const seg: ListingWizardCategorySegment = { id: node.id, title: node.title };
      const nextPath = [...pickerPrefix, seg];
      if (completeOn === 'any') {
        onPickComplete(nextPath);
        return;
      }
      if (nodeIsLeaf(node)) {
        onPickComplete(nextPath);
        return;
      }
      setPickerPrefix(nextPath);
    },
    [categoryTreeRoot, completeOn, drillOptions, onPickComplete, pickerPrefix, searchActive, searchIdToPath, subtreeNodes],
  );

  const loading = Boolean(treeLoading && !categoryTreeRoot);
  const resolvedError = errorText ?? null;
  const resolvedSearchInputTestID = searchInputTestID ?? `${testIDPrefix}-search-input`;

  return (
    <CategoryTreeSearchModalScreen
      visible={visible}
      title={title}
      closeLabel={closeLabelProp}
      searchPlaceholder={searchPlaceholderProp}
      query={query}
      rows={rows}
      loading={loading}
      errorText={resolvedError}
      onRetry={onRetry}
      onDismissModal={onClose}
      onHeaderClose={handleHeaderClose}
      onSearchChange={setQuery}
      onItemPress={handleItemPress}
      optionTestIDPrefix={testIDPrefix}
      headerTestIDPrefix={testIDPrefix}
      searchInputTestID={resolvedSearchInputTestID}
      selectionClearLabel={selectionClearLabel}
      onSelectionClear={onSelectionClear}
    />
  );
}
