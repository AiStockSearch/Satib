import { probeImageUrl } from './probeImageUrl';

function mockHeaders(contentType: string | null) {
  return {
    get: (name: string) => (name.toLowerCase() === 'content-type' ? contentType : null),
  };
}

function mockFetchResponse(params: {
  ok: boolean;
  status: number;
  contentType?: string | null;
}): Response {
  return {
    ok: params.ok,
    status: params.status,
    headers: mockHeaders(params.contentType ?? null),
  } as Response;
}

describe('probeImageUrl', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('returns HEAD result when HEAD is ok with image content-type', async () => {
    const fetchMock = jest.fn().mockResolvedValue(
      mockFetchResponse({ ok: true, status: 200, contentType: 'image/jpeg' })
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://cdn.example.com/a.jpg');

    expect(result.ok).toBe(true);
    expect(result.status).toBe(200);
    expect(result.contentType).toBe('image/jpeg');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'HEAD' });
  });

  it('skips GET when HEAD succeeds without content-type (treated as ok)', async () => {
    const fetchMock = jest.fn().mockResolvedValue(mockFetchResponse({ ok: true, status: 200, contentType: null }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://example.com/x');

    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('falls back to GET when HEAD returns non-image with ok status', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce(mockFetchResponse({ ok: true, status: 200, contentType: 'text/html' }))
      .mockResolvedValueOnce(mockFetchResponse({ ok: true, status: 200, contentType: 'image/png' }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://cdn.example.com/redirect-body');

    expect(result.ok).toBe(true);
    expect(result.contentType).toBe('image/png');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'HEAD' });
    expect(fetchMock.mock.calls[1][1]).toMatchObject({ method: 'GET' });
  });

  it('falls back to GET when HEAD is not ok', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce(mockFetchResponse({ ok: false, status: 405, contentType: null }))
      .mockResolvedValueOnce(mockFetchResponse({ ok: true, status: 200, contentType: 'image/webp' }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://cdn.example.com/b.webp');

    expect(result.ok).toBe(true);
    expect(result.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns HEAD-shaped failure when both HEAD and GET fail', async () => {
    const head = mockFetchResponse({ ok: false, status: 404, contentType: 'application/json' });
    const get = mockFetchResponse({ ok: false, status: 500, contentType: 'text/plain' });
    const fetchMock = jest.fn().mockResolvedValueOnce(head).mockResolvedValueOnce(get);
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://cdn.example.com/missing');

    expect(result.ok).toBe(false);
    expect(result.status).toBe(404);
    expect(result.errorMessage).toContain('Unexpected response');
  });

  it('propagates network error from HEAD then succeeds on GET', async () => {
    const fetchMock = jest
      .fn()
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(mockFetchResponse({ ok: true, status: 200, contentType: 'image/gif' }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://cdn.example.com/c.gif');

    expect(result.ok).toBe(true);
    expect(result.contentType).toBe('image/gif');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('prefers HEAD error when both HEAD and GET throw (GET not ok)', async () => {
    const fetchMock = jest
      .fn()
      .mockRejectedValueOnce(new Error('HEAD failed'))
      .mockRejectedValueOnce(new Error('GET failed'));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const result = await probeImageUrl('https://cdn.example.com/bad');

    expect(result.ok).toBe(false);
    expect(result.errorMessage).toBe('HEAD failed');
  });
});
