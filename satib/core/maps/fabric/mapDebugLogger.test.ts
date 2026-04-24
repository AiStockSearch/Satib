import { uiLogError, uiLogInfo, uiLogWarn } from '@/core/logger';

import { mapDebug, mapDebugError, mapDebugInfo, mapDebugWarn } from './mapDebugLogger';

jest.mock('@/core/logger', () => ({
  uiLogInfo: jest.fn(),
  uiLogWarn: jest.fn(),
  uiLogError: jest.fn(),
}));

describe('mapDebugLogger', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('prefixes map.debug namespace for info events', () => {
    mapDebugInfo('marker.pressed', { markerId: 'pin-1' });
    expect(uiLogInfo).toHaveBeenCalledWith(
      'map.debug.marker.pressed',
      expect.objectContaining({ markerId: 'pin-1' }),
    );
  });

  it('keeps full event names as-is when already prefixed', () => {
    mapDebug('info', 'map.debug.viewport.changed', { screen: 'RealtyMap' });
    expect(uiLogInfo).toHaveBeenCalledWith(
      'map.debug.viewport.changed',
      expect.objectContaining({ screen: 'RealtyMap' }),
    );
  });

  it('routes warn and error helpers to corresponding logger methods', () => {
    mapDebugWarn('error', { reason: 'warning-path' });
    mapDebugError('error', { reason: 'error-path' });

    expect(uiLogWarn).toHaveBeenCalledWith(
      'map.debug.error',
      expect.objectContaining({ reason: 'warning-path' }),
    );
    expect(uiLogError).toHaveBeenCalledWith(
      'map.debug.error',
      expect.objectContaining({ reason: 'error-path' }),
    );
  });
});
