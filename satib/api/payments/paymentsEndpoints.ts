export function getPaymentsTopUpPath(): string {
  return '/payments/top-up';
}

export function getPaymentsStatusPath(id: string): string {
  return `/payments/status/${encodeURIComponent(id)}`;
}

export function getPaymentsStatusLogPath(): string {
  return '/payments/status/:id';
}

export function getPaymentsServicesPath(): string {
  return '/payments/services';
}

