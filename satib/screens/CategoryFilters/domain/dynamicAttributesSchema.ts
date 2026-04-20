export type DynamicFieldType = 'select' | 'multi-select' | 'range' | 'text' | 'boolean';

export type DynamicOption = {
  id: string;
  label: string;
};

export type DynamicFieldSchema = {
  key: string;
  type: DynamicFieldType;
  label: string;
  options?: DynamicOption[];
  minKey?: string;
  maxKey?: string;
};

export function normalizeDynamicFieldSchema(input: DynamicFieldSchema): DynamicFieldSchema {
  return {
    ...input,
    key: input.key.trim(),
    label: input.label.trim(),
    options: input.options?.map((option) => ({
      id: option.id.trim(),
      label: option.label.trim(),
    })),
  };
}
