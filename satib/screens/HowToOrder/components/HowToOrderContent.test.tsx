import React from 'react';
import { render } from '@testing-library/react-native';

import { HowToOrderContent } from './HowToOrderContent';

jest.mock('@/wrapper/AppHeader/AppHeader', () => {
  const React = require('react');
  const { View, Pressable } = require('react-native');
  return {
    AppHeader: ({ rightActions }: { rightActions?: { key?: string; testID?: string }[] }) => (
      <View testID='how-to-order-header'>
        {rightActions?.map((a) => (
          <Pressable key={a.key ?? a.testID} testID={a.testID} accessibilityRole='button' />
        ))}
      </View>
    ),
  };
});

jest.mock('./HowToOrderStepSection', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    HowToOrderStepSection: () => <View testID='how-to-order-step' />,
  };
});

jest.mock('./InfoNote', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    InfoNote: () => <View testID='how-to-order-note' />,
  };
});

jest.mock('@/components/Organisms/LegalFooter/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LegalFooter: () => <View testID='legal-footer' />,
  };
});

describe('HowToOrderContent', () => {
  it('renders core sections and footer', () => {
    const { getByTestId, getAllByTestId } = render(
      <HowToOrderContent
        title='Как заказать'
        supportTitle='Поддержка'
        supportDescription='Описание'
        supportButtonLabel='Написать'
        onPressBack={() => undefined}
      />
    );

    expect(getByTestId('how-to-order-header')).toBeTruthy();
    expect(getAllByTestId('how-to-order-step').length).toBeGreaterThan(0);
    expect(getByTestId('how-to-order-support-button')).toBeTruthy();
    expect(getByTestId('legal-footer')).toBeTruthy();
  });
});
