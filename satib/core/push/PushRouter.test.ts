import { EventBus } from '@/core/events';
import { PushRouter } from './PushRouter';

describe('PushRouter (MVP)', () => {
  it('routes chat_message to chat:message_received', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('chat:message_received', handler);

    router.route({
      type: 'chat_message',
      chatId: 'c1',
      eventId: 'e1',
      createdAt: '2026-03-18T00:00:00.000Z',
      payload: { messageId: 'm1' },
    });

    expect(handler).toHaveBeenCalledWith({
      chatId: 'c1',
      messageId: 'm1',
      createdAt: '2026-03-18T00:00:00.000Z',
    });
  });

  it('routes notification to notifications:invalidate', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('notifications:invalidate', handler);

    router.route({ type: 'notification', chatId: 'c-any' });

    expect(handler).toHaveBeenCalledWith(undefined);
  });

  it('routes search_update to search:invalidate', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('search:invalidate', handler);

    router.route({ type: 'search_update', chatId: '__global__' });

    expect(handler).toHaveBeenCalledWith(undefined);
  });

  it('routes favorite_update to favorites:reconcile_request with adIds', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('favorites:reconcile_request', handler);

    router.route({
      type: 'favorite_update',
      chatId: '__global__',
      payload: { adId: ' ad-42 ' },
    });

    expect(handler).toHaveBeenCalledWith({ adIds: ['ad-42'] });
  });

  it('routes favorites_update without payload to favorites:reconcile_request undefined', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('favorites:reconcile_request', handler);

    router.route({ type: 'favorites_update', chatId: '__global__' });

    expect(handler).toHaveBeenCalledWith(undefined);
  });

  it('routes my_ads_update to my-ads:invalidate', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('my-ads:invalidate', handler);

    router.route({ type: 'my_ads_update', chatId: '__global__' });

    expect(handler).toHaveBeenCalledWith(undefined);
  });

  it('routes unknown type to settings:invalidate', () => {
    const eventBus = new EventBus();
    const router = new PushRouter({ eventBus });

    const handler = jest.fn();
    eventBus.on('settings:invalidate', handler);

    router.route({ type: 'weird', chatId: 'c-any' });

    expect(handler).toHaveBeenCalledWith(undefined);
  });
});

