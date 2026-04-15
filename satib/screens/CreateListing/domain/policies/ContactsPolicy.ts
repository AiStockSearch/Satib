type ContactDraftInput = {
  contacts?: {
    email?: string | null;
    phone?: {
      nationalDigits?: string | null;
    } | null;
  } | null;
};

type ContactsValidationResult =
  | { isValid: true; missing: string[] }
  | { isValid: false; errorKey: 'missing_contacts'; missing: string[] };

export function createContactsPolicy() {
  return {
    validateContacts(input: { draft: ContactDraftInput }): ContactsValidationResult {
      const email = String(input?.draft?.contacts?.email ?? '').trim();
      const digits = String(input?.draft?.contacts?.phone?.nationalDigits ?? '').trim();
      const missing: string[] = [];

      if (!email) missing.push('email');
      if (!digits) missing.push('phone');

      return missing.length > 0
        ? { isValid: false, errorKey: 'missing_contacts', missing }
        : { isValid: true, missing };
    },

    buildContactsMeta(input: { draft: ContactDraftInput; userId?: string | null }) {
      const hasEmail = String(input?.draft?.contacts?.email ?? '').trim().length > 0;
      const hasPhone = String(input?.draft?.contacts?.phone?.nationalDigits ?? '').trim().length > 0;
      const hasUserId = String(input?.userId ?? '').trim().length > 0;
      return { hasEmail, hasPhone, hasUserId };
    },
  };
}
