import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

import type { CategoryAttrDto, CategoryAttrOptionDto } from '@/api/categories/categoriesApi';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';
import type { AppRestyleTheme } from '@/theme';

import { createCharacteriscticWizardStyles } from './styles';
import { CharacteriscticWizardView } from './screen';
import type { CharacteriscticWizardProps } from './types';

type RowVm = {
  code: string;
  label: string;
  valueText: string;
  disabled?: boolean;
  attr: CategoryAttrDto;
};

function pickTranslation(map: Record<string, string> | undefined, lang: string): string {
  if (!map) return '';
  return map[lang] ?? map.ru ?? Object.values(map)[0] ?? '';
}

function optionToItem(opt: CategoryAttrOptionDto, lang: string): SearchItem {
  return {
    id: opt.value,
    label: pickTranslation(opt.translations, lang) || opt.value,
    keywords: [opt.value],
  };
}

function resolveValueText(params: {
  attr: CategoryAttrDto;
  value: ListingWizardCharacteristicValue | undefined;
  lang: string;
  copy: Pick<CharacteriscticWizardProps['copy'], 'yesLabel' | 'noLabel'>;
}): string {
  const { attr, value, lang, copy } = params;
  if (attr.type === 'multiselect') {
    if (!Array.isArray(value) || value.length === 0) return '';
    const opts = attr.options ?? [];
    return value
      .map((id) => opts.find((o) => o.value === id))
      .map((o) => (o ? pickTranslation(o.translations, lang) : ''))
      .filter(Boolean)
      .join(', ');
  }

  if (attr.type === 'bool') {
    if (typeof value !== 'boolean') return '';
    return value ? copy.yesLabel : copy.noLabel;
  }

  if (typeof value !== 'string') return '';

  if (attr.type === 'select') {
    const opt = (attr.options ?? []).find((o) => o.value === value);
    return opt ? pickTranslation(opt.translations, lang) : value;
  }

  return value.trim();
}

function normalizeSchema(schema: CategoryAttrDto[] | null): CategoryAttrDto[] {
  const arr = Array.isArray(schema) ? schema : [];
  return arr
    .filter((a) => a && a.hidden !== true && a.deprecated !== true)
    .slice()
    .sort((a, b) => (Number(a.order ?? 0) || 0) - (Number(b.order ?? 0) || 0));
}

export const CharacteriscticWizard = memo(function CharacteriscticWizard({
  schema,
  loading,
  errorText,
  characteristics,
  onChangeCharacteristic,
  onRetry,
  copy,
}: CharacteriscticWizardProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createCharacteriscticWizardStyles(theme.colors), [theme.colors]);
  const lang = i18n.locale ?? 'ru';

  const normalizedSchema = useMemo(() => normalizeSchema(schema), [schema]);

  const [activeAttrCode, setActiveAttrCode] = useState<string | null>(null);
  const activeAttr = useMemo(
    () => (activeAttrCode ? normalizedSchema.find((a) => a.code === activeAttrCode) ?? null : null),
    [activeAttrCode, normalizedSchema],
  );

  const [textModalDraft, setTextModalDraft] = useState('');

  useEffect(() => {
    if (!activeAttr) return;
    if (activeAttr.type === 'text' || activeAttr.type === 'integer' || activeAttr.type === 'decimal') {
      const v = characteristics[activeAttr.code];
      setTextModalDraft(typeof v === 'string' ? v : '');
    }
  }, [activeAttr, characteristics]);

  const closeActive = useCallback(() => {
    Keyboard.dismiss();
    setActiveAttrCode(null);
  }, []);

  const rows = useMemo<RowVm[]>(() => {
    return normalizedSchema.map((attr) => {
      const label = pickTranslation(attr.title, lang) || attr.code;
      const v = characteristics[attr.code];
      const valueText = resolveValueText({ attr, value: v, lang, copy });
      const requiredMark = attr.is_required ? ' *' : '';
      return {
        code: attr.code,
        label: `${label}${requiredMark}`,
        valueText,
        attr,
      };
    });
  }, [characteristics, copy, lang, normalizedSchema]);

  const viewRows = useMemo(
    () => rows.map(({ attr: _attr, ...rest }) => rest),
    [rows],
  );

  const onPressRow = useCallback((code: string) => setActiveAttrCode(code), []);

  const modalItems = useMemo<SearchItem[]>(() => {
    if (!activeAttr) return [];
    if (activeAttr.type === 'select' || activeAttr.type === 'multiselect') {
      return (activeAttr.options ?? [])
        .map((o) => optionToItem(o, lang))
        .filter((x) => x.id.trim().length > 0 && x.label.trim().length > 0);
    }
    if (activeAttr.type === 'bool') {
      return [
        { id: 'true', label: copy.yesLabel, keywords: ['true', '1'] },
        { id: 'false', label: copy.noLabel, keywords: ['false', '0'] },
      ];
    }
    return [];
  }, [activeAttr, copy.noLabel, copy.yesLabel, lang]);

  const selectedIds = useMemo(() => {
    if (!activeAttr) return [];
    const v = characteristics[activeAttr.code];
    if (activeAttr.type === 'multiselect') return Array.isArray(v) ? v : [];
    if (activeAttr.type === 'bool') return typeof v === 'boolean' ? [String(v)] : [];
    if (typeof v === 'string') return v.trim().length > 0 ? [v] : [];
    return [];
  }, [activeAttr, characteristics]);

  const handleSubmitSelection = useCallback(
    (payload: SearchSubmitPayload) => {
      if (!activeAttr) return;
      if (activeAttr.type === 'multiselect') {
        onChangeCharacteristic(activeAttr.code, payload.selectedIds);
        return;
      }
      if (activeAttr.type === 'bool') {
        const id = payload.selectedIds[0];
        if (id === 'true') onChangeCharacteristic(activeAttr.code, true);
        else if (id === 'false') onChangeCharacteristic(activeAttr.code, false);
        return;
      }
      const id = payload.selectedIds[0] ?? '';
      onChangeCharacteristic(activeAttr.code, id);
    },
    [activeAttr, onChangeCharacteristic],
  );

  const isSelectWithoutOptions = Boolean(activeAttr?.type === 'select' && modalItems.length === 0);
  const isSearchableListVisible = Boolean(
    activeAttr &&
      ((activeAttr.type === 'select' && modalItems.length > 0) ||
        activeAttr.type === 'multiselect' ||
        activeAttr.type === 'bool'),
  );
  const isTextModalVisible = Boolean(
    activeAttr &&
      (isSelectWithoutOptions ||
        activeAttr.type === 'text' ||
        activeAttr.type === 'integer' ||
        activeAttr.type === 'decimal'),
  );

  const handleTextApply = useCallback(() => {
    if (!activeAttr) return;
    onChangeCharacteristic(activeAttr.code, textModalDraft.trim());
    closeActive();
  }, [activeAttr, closeActive, onChangeCharacteristic, textModalDraft]);

  const inputLabel = useMemo(() => (activeAttr ? pickTranslation(activeAttr.title, lang) : ''), [activeAttr, lang]);

  return (
    <CharacteriscticWizardView
      loading={loading}
      errorText={errorText}
      copy={copy}
      styles={styles}
      rows={viewRows}
      onPressRow={onPressRow}
      isSearchableListVisible={isSearchableListVisible}
      isTextModalVisible={isTextModalVisible}
      modalItems={modalItems}
      selectedIds={selectedIds}
      modalMode={activeAttr?.type === 'multiselect' ? 'multi' : 'single'}
      onCloseActive={closeActive}
      onSubmitSelection={handleSubmitSelection}
      onRetry={onRetry}
      inputLabel={inputLabel}
      inputPlaceholder={inputLabel}
      inputValue={textModalDraft}
      onChangeInputValue={setTextModalDraft}
      onApplyInputValue={handleTextApply}
      inputKeyboardType={activeAttr?.type === 'text' ? 'default' : 'numeric'}
    />
  );
});

