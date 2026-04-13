import { PAID_SERVICES_MOCK_PACKAGES } from './paidServicesMockPackages';

describe('PAID_SERVICES_MOCK_PACKAGES', () => {
  it.each(PAID_SERVICES_MOCK_PACKAGES)(
    '$id: totalSom === adsCount * perAdSom',
    (pkg) => {
      expect(pkg.totalSom).toBe(pkg.adsCount * pkg.perAdSom);
    },
  );
});
