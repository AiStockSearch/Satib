import React from 'react';
import { render, act } from '@testing-library/react-native';

import { useImagePicker } from './useImagePicker';

type MockImagePickerModule = {
  requestMediaLibraryPermissionsAsync: jest.Mock<Promise<{ granted: boolean }>, []>;
  requestCameraPermissionsAsync: jest.Mock<Promise<{ granted: boolean }>, []>;
  launchImageLibraryAsync: jest.Mock<
    Promise<{ canceled: boolean; assets?: Array<{ uri: string; assetId?: string }> | null }>,
    [unknown]
  >;
  launchCameraAsync: jest.Mock<
    Promise<{ canceled: boolean; assets?: Array<{ uri: string; assetId?: string }> | null }>,
    [unknown]
  >;
  MediaTypeOptions: { Images: string };
};

const mockImagePickerModule: MockImagePickerModule = {
  requestMediaLibraryPermissionsAsync: jest.fn(),
  requestCameraPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
  launchCameraAsync: jest.fn(),
  MediaTypeOptions: { Images: 'Images' },
};

jest.mock('expo-image-picker', () => mockImagePickerModule);

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

type HookApi = ReturnType<typeof useImagePicker>;

function HookHarness({
  onUpdate,
  postPickDelayMs = 0,
}: {
  onUpdate: (api: HookApi) => void;
  postPickDelayMs?: number;
}) {
  const api = useImagePicker({ postPickDelayMs });
  React.useEffect(() => {
    onUpdate(api);
  }, [api, onUpdate]);
  return null;
}

describe('useImagePicker', () => {
  async function runInAct<T>(fn: () => Promise<T>): Promise<T> {
    let result!: T;
    await act(async () => {
      result = await fn();
    });
    return result;
  }

  function setup(postPickDelayMs = 0) {
    let latestApi: HookApi | null = null;
    const view = render(<HookHarness postPickDelayMs={postPickDelayMs} onUpdate={(api) => { latestApi = api; }} />);

    const getApi = () => {
      if (!latestApi) {
        throw new Error('Hook API is not initialized');
      }
      return latestApi;
    };

    return { ...view, getApi };
  }

  beforeEach(() => {
    jest.clearAllMocks();
    mockImagePickerModule.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: true });
    mockImagePickerModule.requestCameraPermissionsAsync.mockResolvedValue({ granted: true });
    mockImagePickerModule.launchImageLibraryAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://gallery.jpg' }],
    });
    mockImagePickerModule.launchCameraAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://camera.jpg' }],
    });
  });

  it('pickFromGallery возвращает uri и корректно завершает isPicking', async () => {
    const deferredLaunch = createDeferred<{ canceled: boolean; assets?: Array<{ uri: string; assetId?: string }> | null }>();
    mockImagePickerModule.launchImageLibraryAsync.mockReturnValueOnce(deferredLaunch.promise);
    const { getApi } = setup();

    let firstPromise!: Promise<{ uri: string } | null>;
    act(() => {
      firstPromise = getApi().pickFromGallery();
    });
    expect(getApi().isPicking).toBe(true);

    await act(async () => {
      deferredLaunch.resolve({ canceled: false, assets: [{ uri: 'file://done.jpg' }] });
      await expect(firstPromise).resolves.toEqual({ uri: 'file://done.jpg' });
    });
    expect(getApi().isPicking).toBe(false);
  });

  it('pickFromGallery возвращает null при denied permission', async () => {
    mockImagePickerModule.requestMediaLibraryPermissionsAsync.mockResolvedValueOnce({ granted: false });
    const { getApi } = setup();

    await expect(runInAct(() => getApi().pickFromGallery())).resolves.toBeNull();
    expect(mockImagePickerModule.launchImageLibraryAsync).not.toHaveBeenCalled();
    expect(getApi().isPicking).toBe(false);
  });

  it('takeFromCamera возвращает uri при success', async () => {
    const { getApi } = setup();
    await expect(runInAct(() => getApi().takeFromCamera())).resolves.toEqual({ uri: 'file://camera.jpg' });
    expect(mockImagePickerModule.launchCameraAsync).toHaveBeenCalledTimes(1);
    expect(getApi().isPicking).toBe(false);
  });

  it('takeFromCamera возвращает null при canceled', async () => {
    mockImagePickerModule.launchCameraAsync.mockResolvedValueOnce({ canceled: true, assets: null });
    const { getApi } = setup();

    await expect(runInAct(() => getApi().takeFromCamera())).resolves.toBeNull();
    expect(getApi().isPicking).toBe(false);
  });

  it('защищает от повторного запуска во время активного pick', async () => {
    const deferredLaunch = createDeferred<{ canceled: boolean; assets?: Array<{ uri: string; assetId?: string }> | null }>();
    mockImagePickerModule.launchImageLibraryAsync.mockReturnValueOnce(deferredLaunch.promise);
    const { getApi } = setup();

    let firstPromise!: Promise<{ uri: string } | null>;
    act(() => {
      firstPromise = getApi().pickFromGallery();
    });
    await expect(runInAct(() => getApi().pickFromGallery())).resolves.toBeNull();

    await act(async () => {
      deferredLaunch.resolve({ canceled: false, assets: [{ uri: 'file://one.jpg' }] });
      await expect(firstPromise).resolves.toEqual({ uri: 'file://one.jpg' });
    });
    expect(getApi().isPicking).toBe(false);
  });

  it('возвращает null при runtime-ошибке launchImageLibraryAsync', async () => {
    mockImagePickerModule.launchImageLibraryAsync.mockRejectedValueOnce(new Error('picker failed'));
    const { getApi } = setup();

    await expect(runInAct(() => getApi().pickFromGallery())).resolves.toBeNull();
    expect(getApi().isPicking).toBe(false);
  });

  it('учитывает postPickDelayMs перед завершением', async () => {
    jest.useFakeTimers();
    try {
      const { getApi } = setup(450);
      let settled = false;

      let promise!: Promise<void>;
      act(() => {
        promise = getApi().pickFromGallery().then(() => {
          settled = true;
        });
      });

      await act(async () => {
        await Promise.resolve();
      });
      expect(settled).toBe(false);

      act(() => {
        jest.advanceTimersByTime(450);
      });

      await act(async () => {
        await promise;
      });
      expect(settled).toBe(true);
      expect(getApi().isPicking).toBe(false);
    } finally {
      jest.useRealTimers();
    }
  });

  it('безопасно завершается после unmount во время pending операции', async () => {
    const deferredLaunch = createDeferred<{ canceled: boolean; assets?: Array<{ uri: string; assetId?: string }> | null }>();
    mockImagePickerModule.launchImageLibraryAsync.mockReturnValueOnce(deferredLaunch.promise);
    const { getApi, unmount } = setup();

    const promise = runInAct(() => getApi().pickFromGallery());
    unmount();

    deferredLaunch.resolve({ canceled: false, assets: [{ uri: 'file://late.jpg' }] });
    await expect(promise).resolves.toEqual({ uri: 'file://late.jpg' });
  });
});

