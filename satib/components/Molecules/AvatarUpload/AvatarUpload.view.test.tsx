/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AVATAR_UPLOAD_OVERLAY_SVG } from './AvatarUpload.constants';
import { AvatarUploadView } from './AvatarUpload.view';

describe('AvatarUploadView', () => {
  function createBaseProps() {
    return {
      size: 64,
      uri: null,
      isPicking: false,
      isSourceModalVisible: false,
      testID: 'settings-avatar',
      overlayBg: 'rgba(255,255,255,0.9)',
      bg: '#E6E8EB',
      ring: 'rgba(0,0,0,0.08)',
      overlaySvgXml: AVATAR_UPLOAD_OVERLAY_SVG,
      onPressOverlay: jest.fn(),
      onCloseSourceModal: jest.fn(),
      onPickFromCamera: jest.fn(),
      onPickFromGallery: jest.fn(),
    };
  }

  it('renders placeholder when uri is null', () => {
    const props = createBaseProps();
    const { getByText, getByTestId } = render(<AvatarUploadView {...props} />);

    expect(getByText('Фото')).toBeTruthy();
    expect(getByTestId('settings-avatar-placeholder')).toBeTruthy();
  });

  it('calls onPressOverlay by overlay tap', () => {
    const props = createBaseProps();
    const { getByTestId } = render(<AvatarUploadView {...props} />);

    fireEvent.press(getByTestId('settings-avatar'));
    expect(props.onPressOverlay).toHaveBeenCalledTimes(1);
  });

  it('renders source modal actions when visible', () => {
    const props = createBaseProps();
    const { getByText } = render(<AvatarUploadView {...props} isSourceModalVisible />);

    expect(getByText('Закрыть')).toBeTruthy();
    expect(getByText('Камера')).toBeTruthy();
    expect(getByText('Библиотека фотографий')).toBeTruthy();
  });

  it('calls modal action handlers', () => {
    const props = createBaseProps();
    const { getByText } = render(<AvatarUploadView {...props} isSourceModalVisible />);

    fireEvent.press(getByText('Камера'));
    fireEvent.press(getByText('Библиотека фотографий'));
    fireEvent.press(getByText('Закрыть'));

    expect(props.onPickFromCamera).toHaveBeenCalledTimes(1);
    expect(props.onPickFromGallery).toHaveBeenCalledTimes(1);
    expect(props.onCloseSourceModal).toHaveBeenCalledTimes(1);
  });
});

