import { mapBalanceDtoToWalletDisplay } from './mapBalanceDtoToWalletDisplay';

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

  it('handles null dto', () => {
    expect(mapBalanceDtoToWalletDisplay(null)).toEqual({ walletBalance: 0, bonusBalance: 0 });
  });
});
