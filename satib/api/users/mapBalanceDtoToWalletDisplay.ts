import type { UserMeBalanceResponseDto } from './users.types';

function parseMoneyToInt(value: unknown): number {
  if (value == null) return 0;
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return 0;
    return Math.max(0, Math.floor(value));
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    const n = Number.parseFloat(trimmed.replace(',', '.'));
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.floor(n));
  }
  return 0;
}

/**
 * Maps users-service balance DTO to integer amounts for Profile / Wallet (major units).
 */
export function mapBalanceDtoToWalletDisplay(dto: UserMeBalanceResponseDto | null | undefined): {
  walletBalance: number;
  bonusBalance: number;
} {
  if (!dto || typeof dto !== 'object') {
    return { walletBalance: 0, bonusBalance: 0 };
  }

  const walletRaw = dto.balance ?? dto.walletBalance;
  const bonusRaw = dto.bonus ?? dto.bonusBalance ?? dto.bonuses;

  return {
    walletBalance: parseMoneyToInt(walletRaw),
    bonusBalance: parseMoneyToInt(bonusRaw),
  };
}
