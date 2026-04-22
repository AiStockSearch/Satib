import type { CategoryAttrDto, CategoryAttrOptionDto } from '@/api/categories/categoriesApi';
import type { SearchItem, SearchSubmitPayload } from '@/components/Modal/SearchableListModal/SearchableListModal.types';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';

import {
  getCharacteristicOptions,
  hasCharacteristicOptions,
  isMissingRequiredCharacteristicValue,
  normalizeCharacteristicsSchema,
  pickCharacteristicTranslation,
  resolveCharacteristicValueText,
} from './characteristicPresentation';

type CharacteristicWizardCopyLike = {
  yesLabel: string;
  noLabel: string;
  requiredFieldErrorText: string;
};

export type CharacteristicWizardRowVm = {
  code: string;
  label: string;
  /** Подпись без суффикса обязательности — для placeholder инлайн-поля. */
  placeholder: string;
  valueText: string;
  /** Ввод в списке без пикера/листа: текст, свободный select или число без enum-опций. */
  inlineEdit?: 'text' | 'integer' | 'decimal';
  status: 'default' | 'error';
  errorText?: string;
};

export type CharacteristicWizardModalState = {
  isSearchableListVisible: boolean;
  isTextModalVisible: boolean;
};

type CharacteristicWizardContext = {
  schema: CategoryAttrDto[] | null;
  characteristics: Record<string, ListingWizardCharacteristicValue>;
  lang: string;
  copy: CharacteristicWizardCopyLike;
};

export type CharacteristicInlineEditKind = 'text' | 'integer' | 'decimal';

/** Текст, свободный select и числа без enum-опций — инлайн; с опциями — список/пикер. */
export function resolveCharacteristicInlineEdit(attr: CategoryAttrDto): CharacteristicInlineEditKind | null {
  if (hasCharacteristicOptions(attr)) return null;
  if (attr.type === 'text' || attr.type === 'select') return 'text';
  if (attr.type === 'integer') return 'integer';
  if (attr.type === 'decimal') return 'decimal';
  return null;
}

/** @deprecated Используйте resolveCharacteristicInlineEdit(attr) === 'text' */
export function usesInlineTextCharacteristic(attr: CategoryAttrDto): boolean {
  return resolveCharacteristicInlineEdit(attr) === 'text';
}

function optionToItem(opt: CategoryAttrOptionDto, lang: string): SearchItem {
  return {
    id: opt.value,
    label: pickCharacteristicTranslation(opt.translations, lang) || opt.value,
    keywords: [opt.value],
  };
}

export class CharacteristicWizardLogic {
  private readonly normalizedSchema: CategoryAttrDto[];

  constructor(private readonly context: CharacteristicWizardContext) {
    this.normalizedSchema = normalizeCharacteristicsSchema(context.schema);
  }

  getSchema(): CategoryAttrDto[] {
    return this.normalizedSchema;
  }

  getActiveAttr(code: string | null): CategoryAttrDto | null {
    if (!code) return null;
    return this.normalizedSchema.find((attr) => attr.code === code) ?? null;
  }

  getRows(): CharacteristicWizardRowVm[] {
    const { characteristics, lang, copy } = this.context;
    return this.normalizedSchema.map((attr) => {
      const titleLabel = pickCharacteristicTranslation(attr.title, lang) || attr.code;
      const label = `${titleLabel}${attr.is_required ? ' *' : ''}`;
      const value = characteristics[attr.code];
      const valueText = resolveCharacteristicValueText({
        attr,
        value,
        lang,
        yesLabel: copy.yesLabel,
        noLabel: copy.noLabel,
      });
      const isRequiredMissing = isMissingRequiredCharacteristicValue(attr, value);
      const inlineEdit = resolveCharacteristicInlineEdit(attr) ?? undefined;
      return {
        code: attr.code,
        label,
        placeholder: titleLabel,
        valueText,
        inlineEdit,
        status: isRequiredMissing ? 'error' : 'default',
        errorText: isRequiredMissing ? copy.requiredFieldErrorText : undefined,
      };
    });
  }

  /** Раньше открывала лист ввода числа; теперь числа без опций — инлайн. Оставлено для совместимости вызовов. */
  needsTextModal(_attr: CategoryAttrDto | null): boolean {
    return false;
  }

  getModalItems(attr: CategoryAttrDto | null): SearchItem[] {
    if (!attr) return [];
    const options = getCharacteristicOptions(attr);
    if (options.length > 0) {
      return options
        .map((option) => optionToItem(option, this.context.lang))
        .filter((item) => item.id.trim().length > 0 && item.label.trim().length > 0);
    }
    if (attr.type === 'bool') {
      return [
        { id: 'true', label: this.context.copy.yesLabel, keywords: ['true', '1'] },
        { id: 'false', label: this.context.copy.noLabel, keywords: ['false', '0'] },
      ];
    }
    return [];
  }

  getSelectedIds(attr: CategoryAttrDto | null): string[] {
    if (!attr) return [];
    const value = this.context.characteristics[attr.code];
    if (attr.type === 'multiselect') return Array.isArray(value) ? value : [];
    if (hasCharacteristicOptions(attr)) return typeof value === 'string' && value.trim().length > 0 ? [value] : [];
    if (attr.type === 'bool') return typeof value === 'boolean' ? [String(value)] : [];
    if (typeof value === 'string') return value.trim().length > 0 ? [value] : [];
    return [];
  }

  getModalState(attr: CategoryAttrDto | null, modalItems: SearchItem[]): CharacteristicWizardModalState {
    const hasOptions = hasCharacteristicOptions(attr);
    const isPickerByOptions = hasOptions && attr?.type !== 'multiselect';
    const hasListItems = modalItems.length > 0;
    return {
      isSearchableListVisible: Boolean(
        attr &&
          ((attr.type === 'select' && hasListItems) ||
            (attr.type === 'multiselect' && hasListItems) ||
            (attr.type === 'bool' && hasListItems) ||
            isPickerByOptions),
      ),
      isTextModalVisible: Boolean(attr && !hasOptions && this.needsTextModal(attr)),
    };
  }

  normalizeSelection(attr: CategoryAttrDto | null, payload: SearchSubmitPayload): ListingWizardCharacteristicValue | null {
    if (!attr) return null;
    if (attr.type === 'multiselect') return payload.selectedIds;
    if (attr.type === 'bool') {
      const id = payload.selectedIds[0];
      if (id === 'true') return true;
      if (id === 'false') return false;
      return null;
    }
    return payload.selectedIds[0] ?? '';
  }

  resolveInputLabel(attr: CategoryAttrDto | null): string {
    if (!attr) return '';
    return pickCharacteristicTranslation(attr.title, this.context.lang);
  }
}

export function createCharacteristicWizardLogic(context: CharacteristicWizardContext): CharacteristicWizardLogic {
  return new CharacteristicWizardLogic(context);
}
