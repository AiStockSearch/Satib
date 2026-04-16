import { filterFaqSections } from './filterFaqSections';

import type { FaqSection } from '../types';

const sections: FaqSection[] = [
  {
    id: 'payments',
    title: 'Payments and Billing',
    items: [
      {
        id: 'payments-invoice',
        question: 'How can I get an invoice?',
        answer: 'Open billing history and download invoice.',
      },
      {
        id: 'payments-change-method',
        question: 'Can I change payment method?',
        answer: 'You can update card in account settings.',
      },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      {
        id: 'support-contact',
        question: 'How do I contact support?',
        answer: 'Use in-app chat for a quick response.',
      },
    ],
  },
];

describe('filterFaqSections', () => {
  it('preserves the full section when title matches', () => {
    const result = filterFaqSections(sections, '  PAYMENTS  ');

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('payments');
    expect(result[0]?.items).toHaveLength(2);
  });

  it('returns only matching items when question matches', () => {
    const result = filterFaqSections(sections, 'invoice');

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('payments');
    expect(result[0]?.items).toEqual([sections[0].items[0]]);
  });

  it('returns only matching items when answer matches', () => {
    const result = filterFaqSections(sections, 'quick response');

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('support');
    expect(result[0]?.items).toEqual([sections[1].items[0]]);
  });

  it('returns full list for empty query', () => {
    const result = filterFaqSections(sections, '   ');

    expect(result).toEqual(sections);
  });

  it('returns empty list when there are no matches', () => {
    const result = filterFaqSections(sections, 'not-found-text');

    expect(result).toEqual([]);
  });
});
