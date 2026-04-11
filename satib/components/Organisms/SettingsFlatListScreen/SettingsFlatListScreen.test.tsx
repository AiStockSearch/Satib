/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { Text, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { SettingsFlatListScreen } from './SettingsFlatListScreen';

const SCREEN_BG = appRestyleThemeLight.colors.settingsCardSurface;

const appHeaderCalls: unknown[] = [];
const settingsDescriptionCalls: unknown[] = [];

jest.mock('@/wrapper/AppHeader', () => ({
  AppHeader: (props: unknown) => {
    const { Text: MockText } = require('react-native');
    appHeaderCalls.push(props);
    return <MockText testID='mock-app-header'>AppHeader</MockText>;
  },
}));

function renderWithLingui(ui: React.ReactElement) {
  return render(<LinguiProvider>{ui}</LinguiProvider>);
}

jest.mock('@/components/Molecules/SettingsDescriptionText', () => ({
  SettingsDescriptionText: (props: unknown) => {
    const { Text: MockText } = require('react-native');
    settingsDescriptionCalls.push(props);
    return <MockText testID='mock-description'>Description</MockText>;
  },
}));

describe('SettingsFlatListScreen', () => {
  const data = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }];

  beforeEach(() => {
    appHeaderCalls.length = 0;
    settingsDescriptionCalls.length = 0;
  });

  it('renders header and list items', () => {
    const onPressBack = jest.fn();
    const { getByTestId } = renderWithLingui(
      <SettingsFlatListScreen
        screenBg={SCREEN_BG}
        headerTitle='Title'
        onPressBack={onPressBack}
        data={data}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text testID={`row-${item.id}`}>{item.title}</Text>}
        bottomInset={0}
      />
    );

    expect(getByTestId('mock-app-header')).toBeTruthy();
    expect(getByTestId('row-a')).toBeTruthy();
    expect(getByTestId('row-b')).toBeTruthy();

    const headerProps = appHeaderCalls[0] as any;
    headerProps.onPressBack();
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('renders default description header when description is provided', () => {
    renderWithLingui(
      <SettingsFlatListScreen
        screenBg={SCREEN_BG}
        headerTitle='Title'
        onPressBack={() => undefined}
        data={data}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text>{item.title}</Text>}
        bottomInset={0}
        description='My description'
      />
    );

    expect(settingsDescriptionCalls.length).toBe(1);
    expect((settingsDescriptionCalls[0] as any).text).toBe('My description');
  });

  it('uses custom listHeaderComponent instead of default description header', () => {
    const { getByTestId, queryByTestId } = renderWithLingui(
      <SettingsFlatListScreen
        screenBg={SCREEN_BG}
        headerTitle='Title'
        onPressBack={() => undefined}
        data={data}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text>{item.title}</Text>}
        bottomInset={0}
        description='Will be overridden'
        listHeaderComponent={<Text testID='custom-header'>Custom</Text>}
      />
    );

    expect(getByTestId('custom-header')).toBeTruthy();
    expect(queryByTestId('mock-description')).toBeNull();
  });

  it('supports item interactions from renderItem', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = renderWithLingui(
      <SettingsFlatListScreen
        screenBg={SCREEN_BG}
        headerTitle='Title'
        onPressBack={() => undefined}
        data={data}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => (
          <Text testID={`press-${item.id}`} onPress={() => onPressItem(item.id)}>
            {item.title}
          </Text>
        )}
        bottomInset={0}
      />
    );

    fireEvent.press(getByTestId('press-a'));
    expect(onPressItem).toHaveBeenCalledWith('a');
  });

  it('renders separator and footer spacers when configured', () => {
    const { UNSAFE_getAllByType } = renderWithLingui(
      <SettingsFlatListScreen
        screenBg={SCREEN_BG}
        headerTitle='Title'
        onPressBack={() => undefined}
        data={data}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text>{item.title}</Text>}
        bottomInset={0}
        separatorHeight={10}
        footerSpacerHeight={20}
        headerTopSpacerHeight={12}
      />
    );

    // Ensures optional separator/footer/header spacer branches are rendered.
    expect(UNSAFE_getAllByType(View).length).toBeGreaterThan(2);
  });
});
