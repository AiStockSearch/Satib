import type { AxiosInstance } from 'axios';

import { createFilesApi } from './filesApi';

const mockPost = jest.fn(async (_url: string, _data?: unknown, _config?: unknown) => ({
  status: 201,
  data: { id: 'file-1', url: 'https://cdn.example.com/x.jpg' },
})) as unknown as jest.MockedFunction<AxiosInstance['post']>;

jest.mock('@/api/http/axiosClient', () => {
  return {
    createAuthenticatedAxiosClient: jest.fn(() => {
      const http: Partial<AxiosInstance> = {
        post: mockPost,
      };
      return http as AxiosInstance;
    }),
  };
});

class MockFormData {
  entries: Array<{ key: string; value: unknown }> = [];
  append = (key: string, value: unknown) => {
    this.entries.push({ key, value });
  };
}

describe('filesApi.uploadFile', () => {
  beforeEach(() => {
    mockPost.mockClear();
    // @ts-expect-error - test runtime shim
    global.FormData = MockFormData;
  });

  it('uploads avatar with type and file part', async () => {
    const api = createFilesApi({ baseUrl: 'https://example.com' });
    const res = await api.uploadFile({
      fileUri: 'file:///tmp/a.jpg',
      mimeType: 'image/jpeg',
      target: { type: 'avatar' },
    });
    expect(res).toEqual({ id: 'file-1', url: 'https://cdn.example.com/x.jpg' });

    expect(mockPost).toHaveBeenCalledTimes(1);
    const [, data, config] = mockPost.mock.calls[0] as any[];
    expect(config?.headers?.['Content-Type']).toBe('multipart/form-data');

    const fd = data as MockFormData;
    expect(fd.entries.some((e) => e.key === 'type' && e.value === 'avatar')).toBe(true);
    expect(fd.entries.some((e) => e.key === 'file')).toBe(true);
  });

  it('accepts wrapped response shapes (data/result/file)', async () => {
    // data envelope
    mockPost.mockResolvedValueOnce({ status: 201, data: { data: { id: 'file-2', url: 'https://cdn.example.com/2.jpg' } } } as any);
    const api = createFilesApi({ baseUrl: 'https://example.com' });
    await expect(
      api.uploadFile({
        fileUri: 'file:///tmp/a.jpg',
        mimeType: 'image/jpeg',
        target: { type: 'avatar' },
      }),
    ).resolves.toEqual({ id: 'file-2', url: 'https://cdn.example.com/2.jpg' });

    // file envelope + alternate id key
    mockPost.mockResolvedValueOnce({ status: 201, data: { file: { fileId: 'file-3', fileUrl: 'https://cdn.example.com/3.jpg' } } } as any);
    await expect(
      api.uploadFile({
        fileUri: 'file:///tmp/a.jpg',
        mimeType: 'image/jpeg',
        target: { type: 'avatar' },
      }),
    ).resolves.toEqual({ id: 'file-3', url: 'https://cdn.example.com/3.jpg' });
  });

  it('avatar: accepts url-only response (id surrogate = url)', async () => {
    mockPost.mockResolvedValueOnce({ status: 201, data: { url: 'https://cdn.example.com/only-url.jpg' } } as any);
    const api = createFilesApi({ baseUrl: 'https://example.com' });
    await expect(
      api.uploadFile({
        fileUri: 'file:///tmp/a.jpg',
        mimeType: 'image/jpeg',
        target: { type: 'avatar' },
      }),
    ).resolves.toEqual({
      id: 'https://cdn.example.com/only-url.jpg',
      url: 'https://cdn.example.com/only-url.jpg',
    });
  });

  it('ad-image: accepts url-only response (id surrogate = url)', async () => {
    mockPost.mockResolvedValueOnce({ status: 201, data: { url: 'https://cdn.example.com/ad-only-url.jpg' } } as any);
    const api = createFilesApi({ baseUrl: 'https://example.com' });
    await expect(
      api.uploadFile({
        fileUri: 'file:///tmp/a.jpg',
        mimeType: 'image/jpeg',
        target: { type: 'ad-image', adId: 'ad-1' },
      }),
    ).resolves.toEqual({
      id: 'https://cdn.example.com/ad-only-url.jpg',
      url: 'https://cdn.example.com/ad-only-url.jpg',
    });
  });

  it('infers mimeType from uri extension when missing', async () => {
    const api = createFilesApi({ baseUrl: 'https://example.com' });
    await api.uploadFile({
      fileUri: 'file:///tmp/a.webp',
      target: { type: 'avatar' },
    });

    const [, data] = mockPost.mock.calls[0] as any[];
    const fd = data as MockFormData;
    const fileEntry = fd.entries.find((e) => e.key === 'file');
    expect((fileEntry as any)?.value?.type).toBe('image/webp');
  });

  it('includes adId for ad-image and reviewId for review-image', async () => {
    const api = createFilesApi({ baseUrl: 'https://example.com' });

    await api.uploadFile({
      fileUri: 'file:///tmp/a.jpg',
      mimeType: 'image/jpeg',
      target: { type: 'ad-image', adId: 'ad-1' },
    });
    let [, data] = mockPost.mock.calls[0] as any[];
    let fd = data as MockFormData;
    expect(fd.entries.some((e) => e.key === 'adId' && e.value === 'ad-1')).toBe(true);

    mockPost.mockClear();
    await api.uploadFile({
      fileUri: 'file:///tmp/a.jpg',
      mimeType: 'image/jpeg',
      target: { type: 'review-image', reviewId: 'r-1' },
    });
    [, data] = mockPost.mock.calls[0] as any[];
    fd = data as MockFormData;
    expect(fd.entries.some((e) => e.key === 'reviewId' && e.value === 'r-1')).toBe(true);
  });

  it('maps axios error to Error(message) using parseApiError', async () => {
    mockPost.mockImplementationOnce(async () => {
      throw { response: { status: 413, data: { statusCode: 413, message: 'TOO_LARGE', error: 'Payload Too Large' } } };
    });

    const api = createFilesApi({ baseUrl: 'https://example.com' });
    await expect(
      api.uploadFile({
        fileUri: 'file:///tmp/a.jpg',
        mimeType: 'image/jpeg',
        target: { type: 'avatar' },
      }),
    ).rejects.toThrow('TOO_LARGE');
  });
});

