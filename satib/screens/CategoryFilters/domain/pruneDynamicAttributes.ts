import type { DynamicFieldSchema } from './dynamicAttributesSchema';

export function pruneDynamicAttributes(
  attrs: Record<string, unknown>,
  schema: DynamicFieldSchema[],
): Record<string, unknown> {
  const allowed = new Set(schema.map((field) => field.key));
  return Object.fromEntries(Object.entries(attrs).filter(([key]) => allowed.has(key)));
}
