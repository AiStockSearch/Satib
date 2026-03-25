export type ImageProbeResult = {
  ok: boolean;
  status?: number;
  contentType?: string | null;
  errorMessage?: string;
};

async function probeWithMethod(url: string, method: 'HEAD' | 'GET'): Promise<ImageProbeResult> {
  try {
    const response = await fetch(url, {
      method,
      headers: {
        Accept: 'image/*',
      },
    });

    const contentType = response.headers.get('content-type');
    const isImage = contentType?.startsWith('image/');
    const isOk = response.ok && (isImage ?? true);

    return {
      ok: isOk,
      status: response.status,
      contentType,
      errorMessage: isOk
        ? undefined
        : `Unexpected response: status=${response.status}, contentType=${contentType ?? 'unknown'}`,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown network error';
    return {
      ok: false,
      errorMessage: message,
    };
  }
}

export async function probeImageUrl(url: string): Promise<ImageProbeResult> {
  const headResult = await probeWithMethod(url, 'HEAD');
  if (headResult.ok) return headResult;

  // Some CDNs reject HEAD but allow GET.
  const getResult = await probeWithMethod(url, 'GET');
  return getResult.ok ? getResult : headResult;
}
