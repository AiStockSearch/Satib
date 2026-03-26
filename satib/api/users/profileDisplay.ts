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

export function parseAverageRating(value: string | null | undefined): number {
  if (value == null || value === '') return 0;
  const n = Number.parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}
