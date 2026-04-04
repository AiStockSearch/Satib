import type { AxiosInstance } from 'axios';

import { createChatsApi, isChatActionNotSupportedHttpStatus } from './chatsApi';

const mockGet = jest.fn();
const mockPost = jest.fn();
const mockPatch = jest.fn();
const mockDelete = jest.fn();

jest.mock('@/api/http/axiosClient', () => ({
  createAuthenticatedAxiosClient: jest.fn(() => {
    const http: Partial<AxiosInstance> = {
      get: mockGet,
      post: mockPost,
      patch: mockPatch,
      delete: mockDelete,
    };
    return http as AxiosInstance;
  }),
}));

describe('chatsApi state / block', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPatch.mockResolvedValue({ status: 200, data: { ok: true } });
    mockPost.mockResolvedValue({ status: 200, data: {} });
    mockDelete.mockResolvedValue({ status: 204, data: undefined });
  });

  it('patchChatState PATCH /chats/:id/state', async () => {
    const api = createChatsApi({ baseUrl: 'https://x.test' });
    await api.patchChatState('c-1', { archive: true, important: false });
    expect(mockPatch).toHaveBeenCalledWith('/chats/c-1/state', { archive: true, important: false });
  });

  it('bulkChatState POST /chats/bulk/state', async () => {
    const api = createChatsApi({ baseUrl: 'https://x.test' });
    await api.bulkChatState({ chatIds: ['a', 'b'], archive: true });
    expect(mockPost).toHaveBeenCalledWith('/chats/bulk/state', { chatIds: ['a', 'b'], archive: true });
  });

  it('blockUser POST /chats/:id/block', async () => {
    const api = createChatsApi({ baseUrl: 'https://x.test' });
    await api.blockUser('c-9');
    expect(mockPost).toHaveBeenCalledWith('/chats/c-9/block', {});
  });

  it('unblockUser DELETE /chats/:id/block', async () => {
    const api = createChatsApi({ baseUrl: 'https://x.test' });
    await api.unblockUser('c-9');
    expect(mockDelete).toHaveBeenCalledWith('/chats/c-9/block');
  });

  it('patchChatState propagates axios error', async () => {
    mockPatch.mockRejectedValueOnce({ response: { status: 500 } });
    const api = createChatsApi({ baseUrl: 'https://x.test' });
    await expect(api.patchChatState('c', { archive: true })).rejects.toEqual(
      expect.objectContaining({ response: { status: 500 } }),
    );
  });
});

describe('isChatActionNotSupportedHttpStatus', () => {
  it('true for 404 and 501', () => {
    expect(isChatActionNotSupportedHttpStatus({ response: { status: 404 } })).toBe(true);
    expect(isChatActionNotSupportedHttpStatus({ response: { status: 501 } })).toBe(true);
  });

  it('false otherwise', () => {
    expect(isChatActionNotSupportedHttpStatus({ response: { status: 200 } })).toBe(false);
    expect(isChatActionNotSupportedHttpStatus(new Error('x'))).toBe(false);
  });
});
