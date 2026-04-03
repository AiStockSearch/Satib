export function getUserMePath(): string {
  return '/users/me';
}

export function getUserMeBalancePath(): string {
  return '/users/me/balance';
}

export function getUserRequisitesPath(): string {
  return '/users/requisites';
}

export function getUserByIdPath(id: string): string {
  return `/users/${encodeURIComponent(id)}`;
}

