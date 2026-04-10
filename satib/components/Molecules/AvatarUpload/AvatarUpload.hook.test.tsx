/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { useAvatarUpload } from './AvatarUpload.hook';

const mockPickFromGallery = jest.fn();
const mockTakeFromCamera = jest.fn();

jest.mock('@/hooks/useImagePicker', () => ({
  useImagePicker: (...args: unknown[]) => {
    void args;
    return {
      isPicking: false,
      pickFromGallery: mockPickFromGallery,
      takeFromCamera: mockTakeFromCamera,
    };
  },
}));

describe('useAvatarUpload', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPickFromGallery.mockResolvedValue(null);
    mockTakeFromCamera.mockResolvedValue(null);
  });

  it('opens and closes source modal', () => {
    const { result } = renderHook(() => useAvatarUpload({ initialUri: null }));

    expect(result.current.isSourceModalVisible).toBe(false);

    act(() => {
      result.current.onPressOverlay();
    });
    expect(result.current.isSourceModalVisible).toBe(true);

    act(() => {
      result.current.onCloseSourceModal();
    });
    expect(result.current.isSourceModalVisible).toBe(false);
  });

  it('updates uri and calls onUriChange after gallery success', async () => {
    mockPickFromGallery.mockResolvedValueOnce({ uri: 'file://gallery.jpg', assetId: undefined });
    const onUriChange = jest.fn();
    const { result } = renderHook(() => useAvatarUpload({ initialUri: null, onUriChange }));

    await act(async () => {
      await result.current.onPickFromGallery();
    });

    expect(result.current.uri).toBe('file://gallery.jpg');
    expect(onUriChange).toHaveBeenCalledWith('file://gallery.jpg', { assetId: undefined });
  });

  it('updates uri and calls onUriChange after camera success', async () => {
    mockTakeFromCamera.mockResolvedValueOnce({ uri: 'file://camera.jpg', assetId: undefined });
    const onUriChange = jest.fn();
    const { result } = renderHook(() => useAvatarUpload({ initialUri: null, onUriChange }));

    await act(async () => {
      await result.current.onPickFromCamera();
    });

    expect(result.current.uri).toBe('file://camera.jpg');
    expect(onUriChange).toHaveBeenCalledWith('file://camera.jpg', { assetId: undefined });
  });

  it('does not update uri when picker returns null', async () => {
    mockPickFromGallery.mockResolvedValueOnce(null);
    const onUriChange = jest.fn();
    const { result } = renderHook(() => useAvatarUpload({ initialUri: 'file://initial.jpg', onUriChange }));

    await act(async () => {
      await result.current.onPickFromGallery();
    });

    expect(result.current.uri).toBe('file://initial.jpg');
    expect(onUriChange).not.toHaveBeenCalled();
  });
});

