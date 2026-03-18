import React from 'react';
import { render } from '@testing-library/react-native';

import { Typography } from '@/components/Typography';
import { vs } from '@/utils/scale';

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

function flattenStyle(style: unknown): Record<string, unknown> {
  if (!style) return {};
  if (Array.isArray(style)) {
    return style
      .flatMap((s) => (Array.isArray(s) ? s : [s]))
      .filter(Boolean)
      .reduce<Record<string, unknown>>((acc, item) => {
        if (typeof item === 'object') return { ...acc, ...(item as Record<string, unknown>) };
        return acc;
      }, {});
  }
  if (typeof style === 'object') return style as Record<string, unknown>;
  return {};
}

describe('Typography', () => {
  it('defaults: body + inter + regular => InterRegular', () => {
    const { getByTestId } = render(<Typography testID="ty-default">Hello</Typography>);
    const style = flattenStyle(getByTestId('ty-default').props.style);

    expect(style.fontFamily).toBe('InterRegular');
  });

  it('lineHeight uses vs() for title/h1/t/span', () => {
    const cases: Array<{ variant: 'title' | 'h1' | 't' | 'span'; expected: number }> = [
      { variant: 'title', expected: vs(30) },
      { variant: 'h1', expected: vs(26) },
      { variant: 't', expected: vs(24) },
      { variant: 'span', expected: vs(16) },
    ];

    cases.forEach(({ variant, expected }) => {
      const { getByTestId, unmount } = render(
        <Typography testID={`ty-${variant}`} variant={variant}>
          X
        </Typography>
      );

      const style = flattenStyle(getByTestId(`ty-${variant}`).props.style);
      expect(style.lineHeight).toBe(expected);

      unmount();
    });
  });

  it('italic + light + inter => InterLightItalic', () => {
    const { getByTestId } = render(
      <Typography testID="ty-italic" family="inter" weight="light" italic variant="t">
        Italic
      </Typography>
    );
    const style = flattenStyle(getByTestId('ty-italic').props.style);

    expect(style.fontFamily).toBe('InterLightItalic');
    expect(style.lineHeight).toBe(vs(24));
  });

  it('interDisplay + semibold => InterDisplaySemiBold', () => {
    const { getByTestId } = render(
      <Typography testID="ty-display" family="interDisplay" weight="semibold" variant="h1">
        Display
      </Typography>
    );
    const style = flattenStyle(getByTestId('ty-display').props.style);

    expect(style.fontFamily).toBe('InterDisplaySemiBold');
    expect(style.lineHeight).toBe(vs(26));
  });

  it('mono always uses SpaceMono', () => {
    const { getByTestId } = render(
      <Typography testID="ty-mono" family="mono" weight="black" italic variant="span">
        Mono
      </Typography>
    );
    const style = flattenStyle(getByTestId('ty-mono').props.style);

    expect(style.fontFamily).toBe('SpaceMono');
    expect(style.lineHeight).toBe(vs(16));
  });
});

