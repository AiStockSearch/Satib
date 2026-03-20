import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { MarketingDownloadBlock } from './MarketingDownloadBlock';

describe('MarketingDownloadBlock', () => {
  it('renders texts and labels', () => {
    const { getByText } = render(
      <MarketingDownloadBlock
        title="T"
        subtitle="S"
        appStoreLabel="App Store"
        googlePlayLabel="Google Play"
        onPressAppStore={() => undefined}
        onPressGooglePlay={() => undefined}
      />
    );

    expect(getByText('T')).toBeTruthy();
    expect(getByText('S')).toBeTruthy();
    expect(getByText('App Store')).toBeTruthy();
    expect(getByText('Google Play')).toBeTruthy();
  });

  it('calls handlers', () => {
    const onPressAppStore = jest.fn();
    const onPressGooglePlay = jest.fn();

    const { getByText } = render(
      <MarketingDownloadBlock
        title="T"
        subtitle="S"
        appStoreLabel="App Store"
        googlePlayLabel="Google Play"
        onPressAppStore={onPressAppStore}
        onPressGooglePlay={onPressGooglePlay}
      />
    );

    fireEvent.press(getByText('App Store'));
    fireEvent.press(getByText('Google Play'));

    expect(onPressAppStore).toHaveBeenCalledTimes(1);
    expect(onPressGooglePlay).toHaveBeenCalledTimes(1);
  });

  it('does not call google handler when app store pressed', () => {
    const onPressAppStore = jest.fn();
    const onPressGooglePlay = jest.fn();

    const { getByText } = render(
      <MarketingDownloadBlock
        title="T"
        subtitle="S"
        appStoreLabel="App Store"
        googlePlayLabel="Google Play"
        onPressAppStore={onPressAppStore}
        onPressGooglePlay={onPressGooglePlay}
      />
    );

    fireEvent.press(getByText('App Store'));

    expect(onPressAppStore).toHaveBeenCalledTimes(1);
    expect(onPressGooglePlay).toHaveBeenCalledTimes(0);
  });
});

