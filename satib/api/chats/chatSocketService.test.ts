/// <reference types="jest" />

import { QueryClient } from '@tanstack/react-query';
import { io, type Socket } from 'socket.io-client';

import { tokenManager } from '@/core/auth';

import { chatRealtimeBus } from './chatRealtimeBus';
import {
  emitChatReadIfConnected,
  emitChatSendMessageIfConnected,
  emitChatTypingIfConnected,
  stopChatSocket,
  syncChatSocketFromAppState,
} from './chatSocketService';

jest.mock('socket.io-client', () => ({ io: jest.fn() }));
jest.mock('@/api/config', () => ({
  getSatibServerBaseUrl: jest.fn(() => 'https://satib.test'),
}));
jest.mock('@/core/auth', () => ({
  tokenManager: {
    getAccessToken: jest.fn(() => 'access-token'),
  },
}));

const ioMock = jest.mocked(io);

type TestSocket = Socket & { __emit: (ev: string, ...args: unknown[]) => void };

function createFakeSocket(): TestSocket {
  const listeners = new Map<string, Set<(...args: unknown[]) => void>>();
  const s = {
    connected: true,
    on(ev: string, fn: (...args: unknown[]) => void) {
      const set = listeners.get(ev) ?? new Set();
      set.add(fn);
      listeners.set(ev, set);
    },
    off(ev: string, fn: (...args: unknown[]) => void) {
      const set = listeners.get(ev);
      if (!set) return;
      set.delete(fn);
    },
    emit: jest.fn(),
    disconnect: jest.fn(() => {
      (s as { connected: boolean }).connected = false;
    }),
    removeAllListeners: jest.fn(),
    __emit(ev: string, ...args: unknown[]) {
      const set = listeners.get(ev);
      if (!set) return;
      Array.from(set).forEach((fn) => fn(...args));
    },
  };
  return s as unknown as TestSocket;
}

describe('chatSocketService', () => {
  beforeEach(() => {
    ioMock.mockReset();
    jest.mocked(tokenManager.getAccessToken).mockReturnValue('access-token');
    stopChatSocket();
  });

  it('does not call io when realtime disabled', () => {
    const qc = new QueryClient();
    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: false,
    });
    expect(ioMock).not.toHaveBeenCalled();
  });

  it('connects with namespace, path and auth token', () => {
    const fake = createFakeSocket();
    ioMock.mockReturnValue(fake);
    const qc = new QueryClient();
    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: true,
    });
    expect(ioMock).toHaveBeenCalledWith(
      'https://satib.test/ws/chat',
      expect.objectContaining({
        path: '/ws/chat/socket.io/',
        transports: ['websocket'],
        auth: { token: 'access-token' },
      }),
    );
  });

  it('invalidates messages when chat:sendMessage delivers a message payload', () => {
    const fake = createFakeSocket();
    ioMock.mockReturnValue(fake);
    const qc = new QueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: true,
    });

    fake.__emit('chat:sendMessage', { id: 'm-1', chatId: 'c-1', content: 'hi' });

    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('emitChatReadIfConnected emits chat:read when connected', () => {
    const fake = createFakeSocket();
    ioMock.mockReturnValue(fake);
    const qc = new QueryClient();
    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: true,
    });
    fake.connected = true;
    emitChatReadIfConnected({ chatId: ' c1 ', messageId: ' m1 ' });
    expect(fake.emit).toHaveBeenCalledWith('chat:read', { chatId: 'c1', messageId: 'm1' });
  });

  it('emitChatSendMessageIfConnected emits chat:sendMessage when connected', () => {
    const fake = createFakeSocket();
    ioMock.mockReturnValue(fake);
    const qc = new QueryClient();
    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: true,
    });
    fake.connected = true;
    emitChatSendMessageIfConnected({ chatId: 'c1', content: 'hi', tempId: 'tmp-uuid' });
    expect(fake.emit).toHaveBeenCalledWith('chat:sendMessage', { chatId: 'c1', content: 'hi', tempId: 'tmp-uuid' });
  });

  it('emitChatTypingIfConnected emits chat:typing when socket is connected', () => {
    const fake = createFakeSocket();
    ioMock.mockReturnValue(fake);
    const qc = new QueryClient();
    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: true,
    });
    fake.connected = true;
    emitChatTypingIfConnected({ chatId: '  room-9  ', typing: true });
    expect(fake.emit).toHaveBeenCalledWith('chat:typing', { chatId: 'room-9', typing: true });
  });

  it('emits typing on chat:typing for matching chatId', () => {
    const fake = createFakeSocket();
    ioMock.mockReturnValue(fake);
    const qc = new QueryClient();
    const handler = jest.fn();
    const unsub = chatRealtimeBus.on('chat:typing', handler);

    syncChatSocketFromAppState({
      queryClient: qc,
      isSignedIn: true,
      networkOnline: true,
      enabled: true,
    });

    fake.__emit('chat:typing', { chatId: 'room-1', typing: true, userId: 'u-remote' });
    expect(handler).toHaveBeenCalledWith(
      expect.objectContaining({ chatId: 'room-1', typing: true, userId: 'u-remote' }),
    );
    unsub();
  });
});
