import type { UserMeFullResponseDto } from './users.types';

export function buildLocationLine(me: UserMeFullResponseDto | undefined | null): string {
  if (!me) return '';
  return [me.city, me.state, me.country].filter(Boolean).join(', ');
}

export function buildProfileDisplayName(me: UserMeFullResponseDto | undefined | null): string {
  if (!me) return '';
  const parts = [me.name, me.surname, me.patronymic].filter(Boolean) as string[];
  const joined = parts.join(' ').trim();
  if (joined) return joined;
  return me.phone ?? '';
}

/** Основной URL аватара: минимальный `position`, как в ответе UserService. */
export function pickPrimaryAvatarUrl(me: UserMeFullResponseDto | undefined | null): string | null {
  const list = me?.avatars;
  if (!list || list.length === 0) return null;
  const sorted = [...list].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const u = sorted[0]?.url;
  return typeof u === 'string' && u.trim().length > 0 ? u.trim() : null;
}

export function parseAverageRating(value: string | null | undefined): number {
  if (value == null || value === '') return 0;
  const n = Number.parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}
