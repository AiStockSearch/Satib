type OpenInDevelopment = (payload: { title: string; description: string }) => void;

type ParsedApiErrorLike = {
  status?: number | null;
  message?: string;
};

export const KNOWN_PAID_STATUS_CODES = [
  'TOP',
  'PRICE_HIGHLIGHT',
  'AD_HIGHLIGHT',
  'URGENT',
  'AUTO_RENEW',
] as const;

export function hasOnlyKnownPaidStatusCodes(codes: string[]): boolean {
  return codes.every((code) =>
    (KNOWN_PAID_STATUS_CODES as readonly string[]).includes(code)
  );
}

export function openInDevelopment(
  onOpenInDevelopment: OpenInDevelopment | undefined,
  description: string,
  title = 'В разработке'
): void {
  onOpenInDevelopment?.({ title, description });
}

export function withSelectedAdGuard<T>(
  selectedAdId: string | null,
  onOpenInDevelopment: OpenInDevelopment | undefined,
  run: (adId: string) => T
): T | undefined {
  if (!selectedAdId) {
    openInDevelopment(onOpenInDevelopment, 'Не удалось определить выбранное объявление (selectedAdId).');
    return undefined;
  }
  return run(selectedAdId);
}

export function handleBackendNotReady(
  parsed: ParsedApiErrorLike,
  onOpenInDevelopment: OpenInDevelopment | undefined,
  description: string
): boolean {
  if (parsed.status === 404 || parsed.status === 501) {
    openInDevelopment(onOpenInDevelopment, description);
    return true;
  }
  return false;
}

export async function runWithCommandLock<T>(
  setIsCommandInProgress: (value: boolean) => void,
  run: () => Promise<T>
): Promise<T> {
  setIsCommandInProgress(true);
  try {
    return await run();
  } finally {
    setIsCommandInProgress(false);
  }
}

