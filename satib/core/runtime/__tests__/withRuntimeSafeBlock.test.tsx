import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { uiLogError } from '@/core/logger';

import { withRuntimeSafeBlock } from '../withRuntimeSafeBlock';

jest.mock('@/core/logger', () => ({
  uiLogError: jest.fn(),
}));

describe('withRuntimeSafeBlock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders fallback when block crashes', () => {
    const Crash = () => {
      throw new Error('block boom');
    };
    const SafeBlock = withRuntimeSafeBlock(Crash, {
      blockName: 'CrashBlock',
    });

    render(<SafeBlock />);

    expect(screen.getByTestId('runtime-safe-block-fallback-CrashBlock')).toBeTruthy();
    expect(screen.getByText('CrashBlock crashed: block boom')).toBeTruthy();
  });

  it('logs block crash event', () => {
    const Crash = () => {
      throw new Error('log boom');
    };
    const SafeBlock = withRuntimeSafeBlock(Crash, {
      blockName: 'LogBlock',
    });

    render(<SafeBlock />);

    expect(uiLogError).toHaveBeenCalledWith(
      'ui.block_runtime_crash',
      expect.objectContaining({
        blockName: 'LogBlock',
        message: 'log boom',
      })
    );
  });
});
