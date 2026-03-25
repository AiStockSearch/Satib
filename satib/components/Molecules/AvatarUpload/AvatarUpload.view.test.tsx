/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { buildAvatarUploadOverlaySvg } from './AvatarUpload.constants';
import { AvatarUploadView } from './AvatarUpload.view';

const TEST_OVERLAY_XML = buildAvatarUploadOverlaySvg({
  circleFill: 'crimson',
  circleStroke: 'navy',
  innerFill: 'white',
});

describe('AvatarUploadView', () => {
  function createBaseProps() {
    return {
      size: 64,
      uri: null,
      isPicking: false,
      isSourceModalVisible: false,
      testID: 'settings-avatar',
      overlayBg: 'hsla(0, 0%, 100%, 0.9)',
      bg: 'lightgray',
      ring: 'hsla(0, 0%, 0%, 0.08)',
      overlaySvgXml: TEST_OVERLAY_XML,
      onPressOverlay: jest.fn(),
      onCloseSourceModal: jest.fn(),
      onPickFromCamera: jest.fn(),
      onPickFromGallery: jest.fn(),
    };
  }

  function renderView(ui: React.ReactElement) {
    return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
  }

  it('renders placeholder when uri is null', () => {
    const props = createBaseProps();
    const { getByText, getByTestId } = renderView(<AvatarUploadView {...props} />);

    expect(getByText('Фото')).toBeTruthy();
    expect(getByTestId('settings-avatar-placeholder')).toBeTruthy();
  });

  it('calls onPressOverlay by overlay tap', () => {
    const props = createBaseProps();
    const { getByTestId } = renderView(<AvatarUploadView {...props} />);

    fireEvent.press(getByTestId('settings-avatar'));
    expect(props.onPressOverlay).toHaveBeenCalledTimes(1);
  });

  it('renders source modal actions when visible', () => {
    const props = createBaseProps();
    const { getByText } = renderView(<AvatarUploadView {...props} isSourceModalVisible />);

    expect(getByText('Закрыть')).toBeTruthy();
    expect(getByText('Камера')).toBeTruthy();
    expect(getByText('Библиотека фотографий')).toBeTruthy();
  });

  it('calls modal action handlers', () => {
    const props = createBaseProps();
    const { getByText } = renderView(<AvatarUploadView {...props} isSourceModalVisible />);

    fireEvent.press(getByText('Камера'));
    fireEvent.press(getByText('Библиотека фотографий'));
    fireEvent.press(getByText('Закрыть'));

    expect(props.onPickFromCamera).toHaveBeenCalledTimes(1);
    expect(props.onPickFromGallery).toHaveBeenCalledTimes(1);
    expect(props.onCloseSourceModal).toHaveBeenCalledTimes(1);
  });
});
