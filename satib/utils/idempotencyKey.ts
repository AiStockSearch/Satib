export function generateIdempotencyKey(): string {
  // Backend expects uuid; for client-side idempotency a v4-like key is enough.
  // Use Math.random to avoid extra deps; collisions are extremely unlikely for UI submits.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

