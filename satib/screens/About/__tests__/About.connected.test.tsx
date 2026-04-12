import React from 'react';
import { Linking } from 'react-native';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { APP_ROUTER } from '@/constants/ROUTER';

import { AboutScreen } from '../About.connected';

const mockNavigate = jest.fn();
let capturedProps: any;

jest.mock('../About.screen', () => ({
  AboutView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

describe('About.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('builds vm and wires detail navigation handlers', () => {
    render(
      <LinguiProvider>
        <AboutScreen navigation={{ navigate: mockNavigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    expect(capturedProps.vm.headerTitle).toBeTruthy();
    expect(capturedProps.vm.useYandexMap).toBe(false);

    capturedProps.onPressAboutCta();
    capturedProps.onPressContactCta();
    capturedProps.onPressAppStore();
    capturedProps.onPressGooglePlay();

    expect(mockNavigate).toHaveBeenCalledTimes(4);
    expect(mockNavigate).toHaveBeenNthCalledWith(
      1,
      APP_ROUTER.Details,
      expect.objectContaining({ itemId: 'home-about' })
    );
    expect(mockNavigate).toHaveBeenNthCalledWith(2, APP_ROUTER.Contacts);
  });

  it('opens platform links for contact rows', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true as never);

    render(
      <LinguiProvider>
        <AboutScreen navigation={{ navigate: mockNavigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    capturedProps.onPressContactRow('phone');
    capturedProps.onPressContactRow('email');
    capturedProps.onPressContactRow('address');
    await Promise.resolve();

    expect(openURLSpy).toHaveBeenCalledWith(expect.stringMatching(/^tel:/));
    expect(openURLSpy).toHaveBeenCalledWith(expect.stringMatching(/^mailto:/));
    expect(openURLSpy).toHaveBeenCalledWith(
      expect.stringMatching(/^https:\/\/www\.google\.com\/maps\/place\//)
    );
  });
});

