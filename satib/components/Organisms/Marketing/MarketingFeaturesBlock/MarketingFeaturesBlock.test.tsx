import React from 'react';
import { render } from '@testing-library/react-native';

import { MarketingFeaturesBlock } from './MarketingFeaturesBlock';

describe('MarketingFeaturesBlock', () => {
  it('renders title and items', () => {
    const items = [
      { title: 'A', description: 'a' },
      { title: 'B', description: 'b' },
      { title: 'C', description: 'c' },
    ];

    const { getByText } = render(<MarketingFeaturesBlock title="T" items={items} />);

    expect(getByText('T')).toBeTruthy();
    items.forEach((it) => {
      expect(getByText(it.title)).toBeTruthy();
      expect(getByText(it.description)).toBeTruthy();
    });
  });

  it('does not crash with items.length > 3', () => {
    const items = Array.from({ length: 7 }).map((_, i) => ({ title: `T${i}`, description: `D${i}` }));
    const { getByText } = render(<MarketingFeaturesBlock title="T" items={items} />);

    items.forEach((it) => {
      expect(getByText(it.title)).toBeTruthy();
    });
  });

  it('renders only title for empty items', () => {
    const { getByText, queryByText } = render(<MarketingFeaturesBlock title="Only title" items={[]} />);

    expect(getByText('Only title')).toBeTruthy();
    expect(queryByText('A')).toBeNull();
  });
});

