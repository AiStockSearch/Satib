import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { MarketingAboutBlock } from './MarketingAboutBlock';

describe('MarketingAboutBlock', () => {
  it('renders texts', () => {
    const { getByText } = render(
      <MarketingAboutBlock
        pill="P"
        title="T"
        description="D"
        ctaLabel="CTA"
        onPressCta={() => undefined}
      />
    );

    expect(getByText('P')).toBeTruthy();
    expect(getByText('T')).toBeTruthy();
    expect(getByText('D')).toBeTruthy();
    expect(getByText('CTA')).toBeTruthy();
  });

  it('calls onPressCta', () => {
    const onPressCta = jest.fn();

    const { getByText } = render(
      <MarketingAboutBlock
        pill="P"
        title="T"
        description="D"
        ctaLabel="CTA"
        onPressCta={onPressCta}
      />
    );

    fireEvent.press(getByText('CTA'));
    expect(onPressCta).toHaveBeenCalledTimes(1);
  });
});

