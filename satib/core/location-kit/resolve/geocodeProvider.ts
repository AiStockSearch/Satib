const DEV_YANDEX_FLAG = '1';

function readYandexApiKey(): string {
  const fromDedicated = String(process.env.EXPO_PUBLIC_YANDEX_GEOCODER_API_KEY ?? '').trim();
  if (fromDedicated) return fromDedicated;
  return String(process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY ?? '').trim();
}

export function resolveYandexGeocodeConfig(): { enabled: boolean; apiKey: string } {
  const apiKey = readYandexApiKey();
  if (!apiKey) {
    return { enabled: false, apiKey: '' };
  }

  const allowInDev = String(process.env.EXPO_PUBLIC_ENABLE_YANDEX_GEOCODER_IN_DEV ?? '') === DEV_YANDEX_FLAG;
  const enabled = !__DEV__ || allowInDev;
  return { enabled, apiKey };
}
