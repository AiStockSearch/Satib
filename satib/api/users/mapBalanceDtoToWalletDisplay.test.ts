import { mapBalanceDtoToWalletDisplay } from './mapBalanceDtoToWalletDisplay';

/**
 * Representative balance JSON for contract drift checks (until users-service OpenAPI publishes 200 schema).
 * Source of truth for gaps: memory-bank/backend-handoff-users-service-openapi-gaps-2026-04-04.md
 */
export const LIVE_BALANCE_DTO_EXAMPLE = {
  balance: '150000.50',
  bonus: '350.2',
} as const;

describe('mapBalanceDtoToWalletDisplay', () => {
  it('maps balance and bonus numbers', () => {
    expect(mapBalanceDtoToWalletDisplay({ balance: 120_000, bonus: 350 })).toEqual({
      walletBalance: 120_000,
      bonusBalance: 350,
    });
  });

  it('parses decimal strings', () => {
    expect(mapBalanceDtoToWalletDisplay({ balance: '120000.7', bonus: '350.2' })).toEqual({
      walletBalance: 120_000,
      bonusBalance: 350,
    });
  });

  it('handles empty strings and NaN', () => {
    expect(mapBalanceDtoToWalletDisplay({ balance: '', bonus: 'x' })).toEqual({
      walletBalance: 0,
      bonusBalance: 0,
    });
  });

  it('uses walletBalance / bonusBalance aliases', () => {
    expect(
      mapBalanceDtoToWalletDisplay({ walletBalance: 1, bonusBalance: 2 })
    ).toEqual({ walletBalance: 1, bonusBalance: 2 });
  });

  it('uses bonuses alias for bonus field', () => {
    expect(mapBalanceDtoToWalletDisplay({ balance: 10, bonuses: 5 })).toEqual({
      walletBalance: 10,
      bonusBalance: 5,
    });
  });

  it('maps documented LIVE_BALANCE_DTO_EXAMPLE shape to wallet integers', () => {
    expect(mapBalanceDtoToWalletDisplay(LIVE_BALANCE_DTO_EXAMPLE as any)).toEqual({
      walletBalance: 150_000,
      bonusBalance: 350,
    });
  });

  it('handles null dto', () => {
    expect(mapBalanceDtoToWalletDisplay(null)).toEqual({ walletBalance: 0, bonusBalance: 0 });
  });
});
