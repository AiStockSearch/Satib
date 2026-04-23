import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

import type {
  ListingWizardCategoryNode,
  ListingWizardCategorySegment,
} from '@/features/listing-wizard';

import { CategoryTreeSearchModalConnected } from '@/components/Modal/CategoryTreeSearchModal';

export type ListingWizardCategoryPickerSlot = 0 | 1;

export type ListingWizardCategoryPickersContextValue = {
  openCategoryPicker: () => void;
  openSubcategoryPicker: () => void;
};

const ListingWizardCategoryPickersContext = createContext<ListingWizardCategoryPickersContextValue | null>(
  null,
);

export function useListingWizardCategoryPickers(): ListingWizardCategoryPickersContextValue {
  const v = useContext(ListingWizardCategoryPickersContext);
  if (!v) {
    throw new Error('useListingWizardCategoryPickers must be used within ListingWizardCategoryPickersProvider');
  }
  return v;
}

export type ListingWizardCategoryPickersProviderProps = {
  children: React.ReactNode;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  treeLoading: boolean;
  treeError: boolean;
  categoryPath: ListingWizardCategorySegment[];
  pickerCloseSignal: number;
  onPickerOpenChange: (open: boolean) => void;
  onSelectLeafPath: (path: ListingWizardCategorySegment[]) => void;
  onOpenSlotBlocked: (reason: 'need_category') => void;
  modalSlot0Title: string;
  modalSlot1Title: string;
  closeLabel: string;
  searchPlaceholder: string;
};

type ModalsProps = {
  activeSlot: ListingWizardCategoryPickerSlot | null;
  categoryTreeRoot: ListingWizardCategoryNode | null;
  initial0: ListingWizardCategorySegment[];
  initial1: ListingWizardCategorySegment[];
  modalSlot0Title: string;
  modalSlot1Title: string;
  closeLabel: string;
  searchPlaceholder: string;
  onRequestClose: () => void;
  onLeafPath: (path: ListingWizardCategorySegment[]) => void;
};

function ListingWizardCategoryPickersModals({
  activeSlot,
  categoryTreeRoot,
  initial0,
  initial1,
  modalSlot0Title,
  modalSlot1Title,
  closeLabel,
  searchPlaceholder,
  onRequestClose,
  onLeafPath,
}: ModalsProps) {
  const closeAfterPick = useCallback(
    (path: ListingWizardCategorySegment[]) => {
      Keyboard.dismiss();
      onLeafPath(path);
      onRequestClose();
    },
    [onLeafPath, onRequestClose],
  );

  return (
    <>
      <CategoryTreeSearchModalConnected
        visible={activeSlot === 0}
        testIDPrefix='listing-wizard-category-modal-0'
        title={modalSlot0Title}
        closeLabel={closeLabel}
        searchPlaceholder={searchPlaceholder}
        categoryTreeRoot={categoryTreeRoot}
        initialPrefix={initial0}
        searchRootChildrenOnly
        completeOn='any'
        onClose={onRequestClose}
        onPickComplete={closeAfterPick}
      />
      <CategoryTreeSearchModalConnected
        visible={activeSlot === 1}
        testIDPrefix='listing-wizard-category-modal-1'
        title={modalSlot1Title}
        closeLabel={closeLabel}
        searchPlaceholder={searchPlaceholder}
        categoryTreeRoot={categoryTreeRoot}
        initialPrefix={initial1}
        completeOn='leaf'
        onClose={onRequestClose}
        onPickComplete={closeAfterPick}
      />
    </>
  );
}

export function ListingWizardCategoryPickersProvider({
  children,
  categoryTreeRoot,
  treeLoading,
  treeError,
  categoryPath,
  pickerCloseSignal,
  onPickerOpenChange,
  onSelectLeafPath,
  onOpenSlotBlocked,
  modalSlot0Title,
  modalSlot1Title,
  closeLabel,
  searchPlaceholder,
}: ListingWizardCategoryPickersProviderProps) {
  const [activeSlot, setActiveSlot] = useState<ListingWizardCategoryPickerSlot | null>(null);

  useEffect(() => {
    setActiveSlot(null);
  }, [pickerCloseSignal]);

  useEffect(() => {
    onPickerOpenChange(activeSlot !== null);
  }, [activeSlot, onPickerOpenChange]);

  const tryOpen = useCallback(
    (slot: ListingWizardCategoryPickerSlot) => {
      Keyboard.dismiss();
      if (!categoryTreeRoot || treeLoading || treeError) {
        return;
      }
      if (slot === 1 && categoryPath.length < 1) {
        onOpenSlotBlocked('need_category');
        return;
      }
      setActiveSlot(slot);
    },
    [categoryPath.length, categoryTreeRoot, onOpenSlotBlocked, treeError, treeLoading],
  );

  const ctx = useMemo<ListingWizardCategoryPickersContextValue>(
    () => ({
      openCategoryPicker: () => tryOpen(0),
      openSubcategoryPicker: () => tryOpen(1),
    }),
    [tryOpen],
  );

  const initial0 = useMemo<ListingWizardCategorySegment[]>(() => [], []);
  const initial1 = useMemo(() => categoryPath.slice(0, 1), [categoryPath]);

  return (
    <ListingWizardCategoryPickersContext.Provider value={ctx}>
      {children}
      <ListingWizardCategoryPickersModals
        activeSlot={activeSlot}
        categoryTreeRoot={categoryTreeRoot}
        initial0={initial0}
        initial1={initial1}
        modalSlot0Title={modalSlot0Title}
        modalSlot1Title={modalSlot1Title}
        closeLabel={closeLabel}
        searchPlaceholder={searchPlaceholder}
        onRequestClose={() => setActiveSlot(null)}
        onLeafPath={onSelectLeafPath}
      />
    </ListingWizardCategoryPickersContext.Provider>
  );
}
