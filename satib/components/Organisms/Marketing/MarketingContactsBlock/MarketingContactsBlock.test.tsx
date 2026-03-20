import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { MarketingContactsBlock } from './MarketingContactsBlock';

describe('MarketingContactsBlock', () => {
  it('renders title, subtitle, cta and contact rows', () => {
    const { getByText } = render(
      <MarketingContactsBlock
        title='Контакты'
        subtitle='Свяжитесь с нами'
        ctaLabel='Написать нам'
        onPressCta={() => undefined}
        handlePressRow={() => undefined}
        items={[
          { type: 'phone', label: 'Телефон', value: '+998' },
          { type: 'email', label: 'Email', value: 'mail@example.com' },
        ]}
      />
    );

    expect(getByText('Контакты')).toBeTruthy();
    expect(getByText('Свяжитесь с нами')).toBeTruthy();
    expect(getByText('Написать нам')).toBeTruthy();
    expect(getByText('Телефон')).toBeTruthy();
    expect(getByText('+998')).toBeTruthy();
  });

  it('calls cta and row handlers', () => {
    const onPressCta = jest.fn();
    const handlePressRow = jest.fn();

    const { getByText, getByLabelText } = render(
      <MarketingContactsBlock
        title='Контакты'
        subtitle='Свяжитесь с нами'
        ctaLabel='Написать нам'
        onPressCta={onPressCta}
        handlePressRow={handlePressRow}
        items={[{ type: 'phone', label: 'Телефон', value: '+998' }]}
      />
    );

    fireEvent.press(getByText('Написать нам'));
    fireEvent.press(getByLabelText('Телефон'));

    expect(onPressCta).toHaveBeenCalledTimes(1);
    expect(handlePressRow).toHaveBeenCalledWith('phone');
  });

  it('renders with empty items and does not crash', () => {
    const { getByText, queryByText } = render(
      <MarketingContactsBlock
        title='Контакты'
        subtitle='Свяжитесь с нами'
        ctaLabel='Написать нам'
        onPressCta={() => undefined}
        handlePressRow={() => undefined}
        items={[]}
      />
    );

    expect(getByText('Контакты')).toBeTruthy();
    expect(queryByText('Телефон')).toBeNull();
  });
});
