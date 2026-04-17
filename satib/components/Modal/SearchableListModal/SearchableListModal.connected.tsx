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
  emptyTitle,
  emptyDescription,
  retryLabel,
  hasMore = false,
  onLoadMore,
  onRetry,
  onChangeSelection,
  onSubmitSelection,
  singleSelectionAllowDeselect,
  optionTestIDPrefix = DEFAULT_OPTION_TEST_ID_PREFIX,
  closeButtonTestID = DEFAULT_CLOSE_BUTTON_TEST_ID,
  submitButtonTestID = DEFAULT_SUBMIT_BUTTON_TEST_ID,
  searchInputTestID = DEFAULT_SEARCH_INPUT_TEST_ID,
}: SearchableListModalProps) {
  const { i18n } = useLingui();
  const [localQuery, setLocalQuery] = React.useState(defaultSearchValue ?? '');
  const [localSelectedIds, setLocalSelectedIds] = React.useState<string[]>(selectedIds ?? []);

  React.useEffect(() => {
    // In multi-select we keep a local "draft" while modal is open and only
    // sync from outside when opening/closing. Otherwise selection feels laggy
    // because parent state is only committed on "Apply".
    if (mode === 'multi' && visible) return;
    if (selectedIds) {
      setLocalSelectedIds(selectedIds);
    }
  }, [mode, selectedIds, visible]);

  React.useEffect(() => {
    if (!visible) return;
    setLocalSelectedIds(selectedIds ?? []);
    setLocalQuery(searchValue ?? defaultSearchValue ?? '');
  }, [defaultSearchValue, searchValue, selectedIds, visible]);

  const query = searchValue ?? localQuery;
  const activeSelectedIds = mode === 'multi' ? localSelectedIds : (selectedIds ?? localSelectedIds);
  const selectionRef = React.useRef<string[]>(activeSelectedIds);
  const queryRef = React.useRef<string>(query);

  React.useEffect(() => {
    selectionRef.current = activeSelectedIds;
  }, [activeSelectedIds]);

  React.useEffect(() => {
    queryRef.current = query;
  }, [query]);

  const filteredItems = React.useMemo(() => {
    if (!searchEnabled) return items;
    if (onSearchChange) {
      return items;
    }
    return items.filter((item) => includesQuery(item, query));
  }, [items, onSearchChange, query, searchEnabled]);

  const emitSelection = React.useCallback((nextSelectedIds: string[]) => {
    selectionRef.current = nextSelectedIds;
    if (mode === 'multi' || !selectedIds) {
      setLocalSelectedIds(nextSelectedIds);
    }
    onChangeSelection?.(nextSelectedIds);
  }, [mode, onChangeSelection, selectedIds]);

  const handleSearchChange = React.useCallback((nextQuery: string) => {
    queryRef.current = nextQuery;
    if (searchValue === undefined) {
      setLocalQuery(nextQuery);
    }
    onSearchChange?.(nextQuery);
  }, [onSearchChange, searchValue]);

  const handleToggleItem = React.useCallback((id: string) => {
    const target = filteredItems.find((x) => x.id === id);
    if (!target || target.disabled) return;

    if (mode === 'single') {
      if (
        singleSelectionAllowDeselect
        && activeSelectedIds.length === 1
        && activeSelectedIds[0] === id
      ) {
        emitSelection([]);
        onSubmitSelection?.({ selectedIds: [], query: queryRef.current });
        onClose();
        return;
      }
      const next = [id];
      emitSelection(next);
      onSubmitSelection?.({ selectedIds: next, query: queryRef.current });
      onClose();
      return;
    }

    const currentSelectedIds = selectionRef.current;
    const exists = currentSelectedIds.includes(id);
    const next = exists
      ? currentSelectedIds.filter((selectedId) => selectedId !== id)
      : [...currentSelectedIds, id];
    emitSelection(next);
  }, [
    activeSelectedIds,
    emitSelection,
    filteredItems,
    mode,
    onClose,
    onSubmitSelection,
    singleSelectionAllowDeselect,
  ]);

  const handleSubmit = React.useCallback(() => {
    const payload: SearchSubmitPayload = {
      selectedIds: selectionRef.current,
      query: queryRef.current,
    };
    onSubmitSelection?.(payload);
    onClose();
  }, [onClose, onSubmitSelection]);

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
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
      retryLabel={retryLabel}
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
      multiSelectedSectionTitle={i18n._(t`Выбрано`)}
      multiUnselectedSectionTitle={i18n._(t`Не выбрано`)}
    />
  );
}
