/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HelpView } from '../Help.screen';

jest.mock('expo-linear-gradient', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, ...props }: any) => <View {...props}>{children}</View>,
  };
});

jest.mock('@/wrapper/AppHeader', () => ({
  AppHeader: () => null,
}));

describe('Help.screen', () => {
  it('renders heading and description', () => {
    const { getByText } = render(
      <HelpView
        title='Help'
        heading='Need help?'
        description='Choose support or FAQ.'
        supportCta='Support'
        faqCta='FAQ'
        onPressBack={jest.fn()}
      />
    );

    expect(getByText('Need help?')).toBeTruthy();
    expect(getByText('Choose support or FAQ.')).toBeTruthy();
  });

  it('renders both CTAs and calls callbacks when handlers are provided', () => {
    const onPressSupport = jest.fn();
    const onPressFaq = jest.fn();

    const { getByTestId } = render(
      <HelpView
        title='Help'
        heading='Need help?'
        description='Choose support or FAQ.'
        supportCta='Support'
        faqCta='FAQ'
        onPressBack={jest.fn()}
        onPressSupport={onPressSupport}
        onPressFaq={onPressFaq}
      />
    );

    fireEvent.press(getByTestId('help-support-cta'));
    fireEvent.press(getByTestId('help-faq-cta'));

    expect(onPressSupport).toHaveBeenCalledTimes(1);
    expect(onPressFaq).toHaveBeenCalledTimes(1);
  });

  it('disables CTA when label exists but handler is missing', () => {
    const onPressFaq = jest.fn();

    const { getByTestId } = render(
      <HelpView
        title='Help'
        heading='Need help?'
        description='Choose support or FAQ.'
        supportCta='Support'
        faqCta='FAQ'
        onPressBack={jest.fn()}
        onPressFaq={onPressFaq}
      />
    );

    const supportCta = getByTestId('help-support-cta');
    const faqCta = getByTestId('help-faq-cta');

    fireEvent.press(supportCta);
    fireEvent.press(faqCta);

    expect(supportCta.props.accessibilityState).toMatchObject({ disabled: true });
    expect(faqCta.props.accessibilityState).toMatchObject({ disabled: false });
    expect(onPressFaq).toHaveBeenCalledTimes(1);
  });
});
