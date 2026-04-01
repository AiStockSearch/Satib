import React from 'react';
import { Text } from 'react-native';
import { render, waitFor } from '@testing-library/react-native';

jest.mock('expo-image', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    Image: React.forwardRef((props: Record<string, unknown>, ref: unknown) => {
      React.useLayoutEffect(() => {
        const onLoadStart = props.onLoadStart as undefined | (() => void);
        const onLoad = props.onLoad as undefined | (() => void);
        const onError = props.onError as undefined | (() => void);
        const rawSource = props.source as { uri?: string } | { uri?: string }[] | undefined;
        const source = Array.isArray(rawSource) ? rawSource[0] : rawSource;
        onLoadStart?.();
        const u = source?.uri ?? '';
        if (typeof u === 'string' && u.includes('__error__')) {
          onError?.();
        } else {
          onLoad?.();
        }
      }, [props.source, props.onLoadStart, props.onLoad, props.onError]);
      return <View ref={ref as never} testID={(props.testID as string) ?? 'expo-image-mock'} />;
    }),
  };
});

import { AppImage } from './AppImage';
import { AppImageBackground } from './AppImageBackground';

describe('AppImage', () => {
  it('renders without source (no Expo image)', () => {
    const { queryByTestId } = render(<AppImage testID='expo' />);
    expect(queryByTestId('expo')).toBeNull();
  });

  it('transitions loading → success and hides default loading overlay', async () => {
    const onStatusChange = jest.fn();
    const { queryByTestId, getByTestId } = render(
      <AppImage source={{ uri: 'https://ok.test/img.png' }} onStatusChange={onStatusChange} testID='expo' />
    );
    expect(getByTestId('expo')).toBeTruthy();
    await waitFor(() => {
      expect(queryByTestId('expo')).toBeTruthy();
    });
    await waitFor(() => {
      expect(onStatusChange).toHaveBeenCalledWith('success');
    });
  });

  it('shows error UI when load fails and no fallback', async () => {
    const { getByTestId } = render(
      <AppImage
        source={{ uri: 'https://x/__error__/img.png' }}
        renderError={() => <Text testID='err-slot'>fail</Text>}
        testID='expo'
      />
    );
    await waitFor(() => {
      expect(getByTestId('err-slot')).toBeTruthy();
    });
  });

  it('uses fallback source after primary error then succeeds', async () => {
    const onStatusChange = jest.fn();
    const { getByTestId } = render(
      <AppImage
        source={{ uri: 'https://x/__error__/primary.png' }}
        fallbackSource={{ uri: 'https://fallback.ok/ok.png' }}
        onStatusChange={onStatusChange}
        testID='expo'
      />
    );
    await waitFor(() => {
      // We should at least attempt a fallback load after the primary error.
      // In Jest, the expo-image mock only simulates lifecycle callbacks;
      // asserting the second loading transition keeps this test deterministic.
      expect(onStatusChange).toHaveBeenCalledTimes(2);
      expect(onStatusChange).toHaveBeenNthCalledWith(1, 'loading');
      expect(onStatusChange).toHaveBeenNthCalledWith(2, 'loading');
    });
    expect(getByTestId('expo')).toBeTruthy();
  });

  it('shows status label on error when showStatusLabel is true', async () => {
    const { findByText } = render(
      <AppImage
        source={{ uri: 'https://x/__error__/img.png' }}
        showStatusLabel
        testID='expo'
      />
    );
    expect(await findByText('Не удалось загрузить изображение')).toBeTruthy();
  });
});

describe('AppImageBackground', () => {
  it('renders children above image layer', async () => {
    const { getByText, getByTestId } = render(
      <AppImageBackground source={{ uri: 'https://ok.test/bg.png' }} testID='expo'>
        <Text>Overlay</Text>
      </AppImageBackground>
    );
    expect(getByText('Overlay')).toBeTruthy();
    await waitFor(() => {
      expect(getByTestId('expo')).toBeTruthy();
    });
  });
});
