/** Демо-данные пакетов объявлений (суммы как в макете). Без UI-строк — подписи в connected + Lingui. */
export type PaidServicePackageMock = {
  id: string;
  adsCount: number;
  discountPercent: number;
  totalSom: number;
  perAdSom: number;
};

export const PAID_SERVICES_MOCK_PACKAGES: readonly PaidServicePackageMock[] = [
  { id: 'pkg-1', adsCount: 1, discountPercent: 3, totalSom: 2_890, perAdSom: 2_890 },
  { id: 'pkg-2', adsCount: 2, discountPercent: 3, totalSom: 5_820, perAdSom: 2_910 },
  { id: 'pkg-3', adsCount: 3, discountPercent: 5, totalSom: 8_550, perAdSom: 2_850 },
  { id: 'pkg-4', adsCount: 5, discountPercent: 6, totalSom: 14_100, perAdSom: 2_820 },
  { id: 'pkg-5', adsCount: 7, discountPercent: 7, totalSom: 19_600, perAdSom: 2_800 },
  { id: 'pkg-6', adsCount: 10, discountPercent: 7, totalSom: 27_900, perAdSom: 2_790 },
  { id: 'pkg-7', adsCount: 15, discountPercent: 8, totalSom: 41_400, perAdSom: 2_760 },
  { id: 'pkg-8', adsCount: 30, discountPercent: 9, totalSom: 81_900, perAdSom: 2_730 },
] as const;

export const PAID_SERVICES_DEFAULT_PACKAGE_ID = 'pkg-2';
