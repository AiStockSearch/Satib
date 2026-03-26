import { z } from 'zod';

export type EditEmailValidationErrorKey = 'invalid_email';

export const editEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .refine((v) => (v.length === 0 ? true : z.string().email().safeParse(v).success), 'invalid_email'),
});

export function validateEditEmail(values: { email: string }): {
  ok: boolean;
  errors: Partial<Record<'email', EditEmailValidationErrorKey>>;
} {
  const parsed = editEmailSchema.safeParse(values);
  if (parsed.success) return { ok: true, errors: {} };

  const errors: Partial<Record<'email', EditEmailValidationErrorKey>> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as 'email' | undefined;
    if (!key) continue;
    const msg = issue.message as EditEmailValidationErrorKey;
    if (!errors[key]) errors[key] = msg;
  }
  return { ok: false, errors };
}

