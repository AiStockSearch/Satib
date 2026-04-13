import { Alert } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { withRuntimeSafeScreen } from '@/core/runtime';

describe('runtime safe screen contract', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows technical fallback and alert for crash', () => {
    const Crash = () => {
      throw new Error('contract crash');
    };
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const Guarded = withRuntimeSafeScreen(Crash, { screenName: 'ContractScreen', showAlert: true });

    render(<Guarded />);

    expect(screen.getByTestId('runtime-safe-fallback-root')).toBeTruthy();
    expect(screen.getByText('contract crash')).toBeTruthy();
    expect(alertSpy).toHaveBeenCalled();
  });

  it('keeps retry button available', () => {
    const Crash = () => {
      throw new Error('still crashing');
    };
    const Guarded = withRuntimeSafeScreen(Crash, { screenName: 'ContractScreen' });

    render(<Guarded />);
    fireEvent.press(screen.getByTestId('runtime-safe-retry-button'));
    expect(screen.getByTestId('runtime-safe-fallback-root')).toBeTruthy();
  });
});
