import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import { ResilientBlockShell } from './ResilientBlockShell';

describe('ResilientBlockShell', () => {
  it('renders loader with `${blockId}-loading` testID', () => {
    const { getByTestId } = render(
      <ResilientBlockShell
        blockId='x'
        loaderColor='black'
        status={{ isLoading: true, isError: false, isEmpty: false }}
        renderContent={() => <Text>content</Text>}
      />
    );

    expect(getByTestId('x-loading')).toBeTruthy();
  });

  it('renders empty wrapper with `${blockId}-empty` when policy render', () => {
    const { getByTestId } = render(
      <ResilientBlockShell
        blockId='x'
        loaderColor='black'
        emptyPolicy='render'
        status={{ isLoading: false, isError: false, isEmpty: true }}
        renderContent={() => <Text>content</Text>}
        renderEmpty={() => <Text>empty</Text>}
      />
    );

    expect(getByTestId('x-empty')).toBeTruthy();
  });

  it('renders error wrapper with `${blockId}-error` when policy render', () => {
    const { getByTestId } = render(
      <ResilientBlockShell
        blockId='x'
        loaderColor='black'
        errorPolicy='render'
        status={{ isLoading: false, isError: true, isEmpty: false }}
        renderContent={() => <Text>content</Text>}
        renderError={() => <Text>error</Text>}
      />
    );

    expect(getByTestId('x-error')).toBeTruthy();
  });
});

