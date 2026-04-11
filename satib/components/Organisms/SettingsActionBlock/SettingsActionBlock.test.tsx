/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { SettingsActionBlock } from './SettingsActionBlock';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { AppRestyleProvider } from '@/theme';

const mockUseColorScheme = jest.fn();

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => mockUseColorScheme(),
}));

const mockSettingsActionRow = jest.fn((_props: unknown) => null);

jest.mock('@/components/Molecules/SettingsActionRow', () => ({
  SettingsActionRow: (props: unknown) => {
    mockSettingsActionRow(props);
    return null;
  },
}));

describe('SettingsActionBlock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders container with default testID and maps all rows', () => {
    mockUseColorScheme.mockReturnValue('light');

    const rows: SettingsActionRowModel[] = [
      { id: '1', label: 'A', onPress: jest.fn() },
      { id: '2', label: 'B', onPress: jest.fn() },
      { id: '3', label: 'C', onPress: jest.fn() },
    ];

    const { getByTestId } = render(
      <AppRestyleProvider forcedScheme='light'>
        <SettingsActionBlock
          id='blk'
          rows={rows}
          backgroundColor='white'
          borderColor='black'
          separatorColor='hsla(0, 0%, 0%, 0.08)'
        />
      </AppRestyleProvider>
    );

    expect(getByTestId('settings-block-blk')).toBeTruthy();
    expect(mockSettingsActionRow).toHaveBeenCalledTimes(3);
  });

  it('passes showSeparator=true for all but last row', () => {
    mockUseColorScheme.mockReturnValue('light');

    const rows: SettingsActionRowModel[] = [
      { id: 'r1', label: 'R1', onPress: jest.fn() },
      { id: 'r2', label: 'R2', onPress: jest.fn() },
      { id: 'r3', label: 'R3', onPress: jest.fn() },
    ];

    render(
      <AppRestyleProvider forcedScheme='light'>
        <SettingsActionBlock
          id='blk2'
          rows={rows}
          backgroundColor='white'
          borderColor='black'
          separatorColor='hsla(0, 0%, 0%, 0.08)'
        />
      </AppRestyleProvider>
    );

    const byId = new Map<string, any>();
    for (const call of mockSettingsActionRow.mock.calls) {
      const props = call[0] as any;
      byId.set(props.row.id, props);
    }

    expect(byId.get('r1').showSeparator).toBe(true);
    expect(byId.get('r2').showSeparator).toBe(true);
    expect(byId.get('r3').showSeparator).toBe(false);
  });

  it('computes iconColor/chevronColor for dark theme', () => {
    mockUseColorScheme.mockReturnValue('dark');

    const rows: SettingsActionRowModel[] = [{ id: 'd1', label: 'D1', onPress: jest.fn() }];

    render(
      <AppRestyleProvider forcedScheme='dark'>
        <SettingsActionBlock
          id='blk3'
          rows={rows}
          backgroundColor='black'
          borderColor='black'
          separatorColor='hsla(0, 0%, 100%, 0.10)'
        />
      </AppRestyleProvider>
    );

    const props = mockSettingsActionRow.mock.calls[0][0] as any;
    expect(props.iconColor).toBeTruthy();
    expect(props.chevronColor).toBeTruthy();
  });

  it('safe when rows are empty', () => {
    mockUseColorScheme.mockReturnValue('light');

    render(
      <AppRestyleProvider forcedScheme='light'>
        <SettingsActionBlock
          id='blk-empty'
          rows={[]}
          backgroundColor='white'
          borderColor='black'
          separatorColor='hsla(0, 0%, 0%, 0.08)'
        />
      </AppRestyleProvider>
    );

    expect(mockSettingsActionRow).toHaveBeenCalledTimes(0);
  });

  it('supports custom testID and summary accessibility role', () => {
    mockUseColorScheme.mockReturnValue('light');

    const rows: SettingsActionRowModel[] = [{ id: 'single', label: 'Single', onPress: jest.fn() }];
    const { getByTestId } = render(
      <AppRestyleProvider forcedScheme='light'>
        <SettingsActionBlock
          id='blk-custom'
          testID='custom-settings-block'
          rows={rows}
          backgroundColor='white'
          borderColor='black'
          separatorColor='hsla(0, 0%, 0%, 0.08)'
        />
      </AppRestyleProvider>
    );

    const node = getByTestId('custom-settings-block');
    expect(node).toBeTruthy();
    expect(node.props.accessibilityRole).toBe('summary');
  });
});

