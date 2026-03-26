import { z } from 'zod';

export type EditContactsValidationErrorKey = 'required_one_of';

export const editContactsSchema = z
  .object({
    name: z.string().trim(),
    location: z.string().trim(),
    phone: z.string().trim(),
  })
  .refine((v) => v.name.length > 0 || v.location.length > 0 || v.phone.length > 0, 'required_one_of');

export function validateEditContacts(values: { name: string; location: string; phone: string }): {
  ok: boolean;
  errors: Partial<Record<'name' | 'location' | 'phone', EditContactsValidationErrorKey>>;
} {
  const parsed = editContactsSchema.safeParse(values);
  if (parsed.success) return { ok: true, errors: {} };

  const first = parsed.error.issues[0];
  const key = first?.message as EditContactsValidationErrorKey | undefined;
  if (key === 'required_one_of') {
    return { ok: false, errors: { name: 'required_one_of', location: 'required_one_of', phone: 'required_one_of' } };
  }
  return { ok: false, errors: { name: 'required_one_of', location: 'required_one_of', phone: 'required_one_of' } };
}

