export type HttpLogPayloadMode = 'full' | 'safe' | 'none';

export type HttpLogPayloadPolicy = Record<string, HttpLogPayloadMode>;

export const DEFAULT_HTTP_LOG_PAYLOAD_MODE: HttpLogPayloadMode = 'safe';

export function resolveHttpLogPayloadMode(
  urlKey: string,
  policy: HttpLogPayloadPolicy | undefined
): HttpLogPayloadMode {
  if (!policy) return DEFAULT_HTTP_LOG_PAYLOAD_MODE;
  return policy[urlKey] ?? DEFAULT_HTTP_LOG_PAYLOAD_MODE;
}
