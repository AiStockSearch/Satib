import { Alert } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { uiLogError } from '@/core/logger';

import { withRuntimeSafeScreen } from '../withRuntimeSafeScreen';

jest.mock('@/core/logger', () => ({
  uiLogError: jest.fn(),
}));

describe('withRuntimeSafeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders technical fallback and shows alert when wrapped screen throws', () => {
    const CrashingScreen = () => {
      throw new Error('home fetch crash');
    };
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const Guarded = withRuntimeSafeScreen(CrashingScreen, {
      screenName: 'Home',
      showAlert: true,
      fallbackTitle: 'Runtime error',
      alertTitle: 'Runtime error',
      alertOkLabel: 'OK',
    });

    render(<Guarded />);

    expect(screen.getByTestId('runtime-safe-fallback-scroll')).toBeTruthy();
    expect(screen.getByText('home fetch crash')).toBeTruthy();
    expect(alertSpy).toHaveBeenCalledWith(
      'Runtime error',
      'home fetch crash',
      expect.any(Array)
    );
  });

  it('calls retry callback when pressing retry button', () => {
    const onRetry = jest.fn();
    const AlwaysCrash = () => {
      throw new Error('boom always');
    };
    const Guarded = withRuntimeSafeScreen(AlwaysCrash, {
      screenName: 'Home',
      onRetry,
    });

    render(<Guarded />);
    fireEvent.press(screen.getByTestId('runtime-safe-retry-button'));

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('runtime-safe-fallback-root')).toBeTruthy();
  });

  it('logs structured crash payload', () => {
    const CrashingScreen = () => {
      throw new Error('boom');
    };
    const Guarded = withRuntimeSafeScreen(CrashingScreen, {
      screenName: 'Home',
    });

    render(<Guarded />);

    expect(uiLogError).toHaveBeenCalledWith(
      'screen.runtime_crash',
      expect.objectContaining({
        screenName: 'Home',
        message: 'boom',
      })
    );
  });
});
