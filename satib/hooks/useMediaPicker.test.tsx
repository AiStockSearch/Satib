import React from 'react';
import { act, render } from '@testing-library/react-native';

import { useMediaPicker } from './useMediaPicker';

type MockImagePickerModule = {
  requestMediaLibraryPermissionsAsync: jest.Mock<Promise<{ granted: boolean }>, []>;
  requestCameraPermissionsAsync: jest.Mock<Promise<{ granted: boolean }>, []>;
  launchImageLibraryAsync: jest.Mock<Promise<any>, [unknown]>;
  launchCameraAsync: jest.Mock<Promise<any>, [unknown]>;
  MediaTypeOptions: { Images: string; Videos: string };
};

const mockImagePickerModule: MockImagePickerModule = {
  requestMediaLibraryPermissionsAsync: jest.fn(),
  requestCameraPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
  launchCameraAsync: jest.fn(),
  MediaTypeOptions: { Images: 'Images', Videos: 'Videos' },
};

jest.mock('expo-image-picker', () => mockImagePickerModule);

jest.mock('react-native-compressor', () => ({
  Video: {
    compress: jest.fn(async (uri: string) => `${uri}-compressed`),
  },
}));

type HookApi = ReturnType<typeof useMediaPicker>;

function HookHarness({ onUpdate }: { onUpdate: (api: HookApi) => void }) {
  const api = useMediaPicker({ maxVideoSizeBytes: 10 });
  React.useEffect(() => {
    onUpdate(api);
  }, [api, onUpdate]);
  return null;
}

describe('useMediaPicker', () => {
  async function runInAct<T>(fn: () => Promise<T>): Promise<T> {
    let result!: T;
    await act(async () => {
      result = await fn();
    });
    return result;
  }

  function setup() {
    let latestApi: HookApi | null = null;
    const view = render(<HookHarness onUpdate={(api) => { latestApi = api; }} />);

    const getApi = () => {
      if (!latestApi) throw new Error('Hook API is not initialized');
      return latestApi;
    };
    return { ...view, getApi };
  }

  beforeEach(() => {
    jest.clearAllMocks();
    mockImagePickerModule.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: true });
    mockImagePickerModule.requestCameraPermissionsAsync.mockResolvedValue({ granted: true });
  });

  it('pickPhotosFromGallery returns uris + meta', async () => {
    mockImagePickerModule.launchImageLibraryAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://a.jpg', width: 200, height: 200, fileSize: 123, mimeType: 'image/jpeg' }],
    });
    const { getApi } = setup();
    const res = await runInAct(() => getApi().pickPhotosFromGallery());
    expect(res?.kind).toBe('photo');
    expect(res?.uris).toEqual(['file://a.jpg']);
    expect(res?.metaByUri['file://a.jpg']?.mimeType).toBe('image/jpeg');
  });

  it('pickVideoFromGallery compresses when compressor is available', async () => {
    mockImagePickerModule.launchImageLibraryAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://v.mp4', duration: 66000, mimeType: 'video/mp4' }],
    });
    const { getApi } = setup();
    const res = await runInAct(() => getApi().pickVideoFromGallery());
    expect(res?.kind).toBe('video');
    expect(res?.uris).toEqual(['file://v.mp4-compressed']);
  });
});

