import React from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { SearchableListModalScreen } from './SearchableListModal.screen';
import type { SearchItem, SearchSubmitPayload, SearchableListModalProps } from './SearchableListModal.types';

const DEFAULT_OPTION_TEST_ID_PREFIX = 'searchable-list-modal-option';
const DEFAULT_CLOSE_BUTTON_TEST_ID = 'searchable-list-modal-close-button';
const DEFAULT_SUBMIT_BUTTON_TEST_ID = 'searchable-list-modal-submit-button';
const DEFAULT_SEARCH_INPUT_TEST_ID = 'searchable-list-modal-search-input';

function includesQuery(item: SearchItem, query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return true;
  if (item.label.toLocaleLowerCase().includes(normalizedQuery)) return true;
  if (item.subtitle?.toLocaleLowerCase().includes(normalizedQuery)) return true;
  return (item.keywords ?? []).some((keyword) => keyword.toLocaleLowerCase().includes(normalizedQuery));
}

export function SearchableListModalConnected({
  visible,
  onClose,
  title,
  closeLabel,
  showCloseButton = true,
  searchPlaceholder,
  submitLabel,
  searchEnabled = true,
  mode = 'single',
  items,
  selectedIds,
  searchValue,
  defaultSearchValue,
  onSearchChange,
  loading = false,
  errorText,
  hasMore = false,
  onLoadMore,
  onRetry,
  onChangeSelection,
  onSubmitSelection,
  optionTestIDPrefix = DEFAULT_OPTION_TEST_ID_PREFIX,
  closeButtonTestID = DEFAULT_CLOSE_BUTTON_TEST_ID,
  submitButtonTestID = DEFAULT_SUBMIT_BUTTON_TEST_ID,
  searchInputTestID = DEFAULT_SEARCH_INPUT_TEST_ID,
}: SearchableListModalProps) {
  const { i18n } = useLingui();
  const [localQuery, setLocalQuery] = React.useState(defaultSearchValue ?? '');
  const [localSelectedIds, setLocalSelectedIds] = React.useState<string[]>(selectedIds ?? []);

  React.useEffect(() => {
    if (selectedIds) {
      setLocalSelectedIds(selectedIds);
    }
  }, [selectedIds]);

  React.useEffect(() => {
    if (!visible) return;
    setLocalSelectedIds(selectedIds ?? []);
    setLocalQuery(searchValue ?? defaultSearchValue ?? '');
  }, [defaultSearchValue, searchValue, selectedIds, visible]);

  const query = searchValue ?? localQuery;
  const activeSelectedIds = selectedIds ?? localSelectedIds;

  const filteredItems = React.useMemo(() => {
    if (!searchEnabled) return items;
    if (onSearchChange) {
      return items;
    }
    return items.filter((item) => includesQuery(item, query));
  }, [items, onSearchChange, query, searchEnabled]);

  const emitSelection = React.useCallback((nextSelectedIds: string[]) => {
    if (!selectedIds) {
      setLocalSelectedIds(nextSelectedIds);
    }
    onChangeSelection?.(nextSelectedIds);
  }, [onChangeSelection, selectedIds]);

  const handleSearchChange = React.useCallback((nextQuery: string) => {
    if (searchValue === undefined) {
      setLocalQuery(nextQuery);
    }
    onSearchChange?.(nextQuery);
  }, [onSearchChange, searchValue]);

  const handleToggleItem = React.useCallback((id: string) => {
    const target = filteredItems.find((x) => x.id === id);
    if (!target || target.disabled) return;

    if (mode === 'single') {
      const next = [id];
      emitSelection(next);
      onSubmitSelection?.({ selectedIds: next, query });
      onClose();
      return;
    }

    const exists = activeSelectedIds.includes(id);
    const next = exists
      ? activeSelectedIds.filter((selectedId) => selectedId !== id)
      : [...activeSelectedIds, id];
    emitSelection(next);
  }, [activeSelectedIds, emitSelection, filteredItems, mode, onClose, onSubmitSelection, query]);

  const handleSubmit = React.useCallback(() => {
    const payload: SearchSubmitPayload = { selectedIds: activeSelectedIds, query };
    onSubmitSelection?.(payload);
    onClose();
  }, [activeSelectedIds, onClose, onSubmitSelection, query]);

  return (
    <SearchableListModalScreen
      visible={visible}
      title={title ?? i18n._(t`Выберите значение`)}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      searchPlaceholder={searchPlaceholder ?? i18n._(t`Поиск...`)}
      submitLabel={submitLabel ?? i18n._(t`Применить`)}
      searchEnabled={searchEnabled}
      mode={mode}
      query={query}
      items={filteredItems}
      selectedIds={activeSelectedIds}
      loading={loading}
      errorText={errorText}
      hasMore={hasMore}
      onClose={onClose}
      onSearchChange={handleSearchChange}
      onToggleItem={handleToggleItem}
      onSubmit={handleSubmit}
      onLoadMore={onLoadMore}
      onRetry={onRetry}
      optionTestIDPrefix={optionTestIDPrefix}
      closeButtonTestID={closeButtonTestID}
      submitButtonTestID={submitButtonTestID}
      searchInputTestID={searchInputTestID}
    />
  );
}
