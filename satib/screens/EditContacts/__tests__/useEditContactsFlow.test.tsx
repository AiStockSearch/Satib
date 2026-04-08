/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { useEditContactsFlow } from '../useEditContactsFlow';

const SCREEN_BG = appRestyleThemeLight.colors.settingsCardSurface;

const copy = {
  title: 'Контактные данные',
  requiredOneOf: 'Заполните имя или местоположение',
  nameLabel: 'Имя',
  namePlaceholder: 'Введите имя',
  locationLabel: 'Ваше местоположение',
  locationPlaceholder: 'Выберите местоположение',
  phoneLabel: 'Ваш контактный номер',
  saveLabel: 'Сохранить',
  modals: {
    savingTitle: 'Сохранение...',
    savedTitle: 'Контактные данные обновлены',
    savedDescription: 'Изменения сохранены и применены к вашему профилю',
    doneLabel: 'Готово',
    saveErrorTitle: 'Не удалось сохранить',
    saveErrorDescription: 'Проверьте интернет-соединение и попробуйте ещё раз',
    retryLabel: 'Повторить',
    locationTitle: 'Местоположение',
    locationSearchPlaceholder: 'Выберите или введите адрес в поиск',
  },
} as const;

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({ isSignedIn: true }),
}));

jest.mock('@/wrapper/Modal/action.modal', () => ({
  useModalVisible: () => ({
    visible: false,
    show: jest.fn(),
    hide: jest.fn(),
  }),
}));

const mockUpdateMeMutationState = {
  isPending: false,
  mutate: jest.fn(),
};

jest.mock('@/api/users', () => ({
  buildProfileDisplayName: (me: { name?: string | null; phone?: string }) =>
    [me?.name].filter(Boolean).join(' ') || me?.phone || '',
  buildLocationLine: (me: { city?: string | null }) => (me?.city ? String(me.city) : ''),
  useUserMeQuery: () => ({
    data: {
      id: 'u1',
      phone: '+998901234567',
      name: 'Test',
      city: 'Tashkent',
      role: 'user',
      lang: 'ru',
    },
  }),
  useUpdateMeMutation: () => mockUpdateMeMutationState,
}));

describe('useEditContactsFlow', () => {
  const navigation = {
    canGoBack: () => true,
    goBack: jest.fn(),
    navigate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUpdateMeMutationState.isPending = false;
    mockUpdateMeMutationState.mutate.mockReset();
  });

  it('does not call mutate when update is already pending', () => {
    mockUpdateMeMutationState.isPending = true;

    const { result } = renderHook(() => useEditContactsFlow({ copy: copy as any, navigation: navigation as any, screenBg: SCREEN_BG }));

    act(() => {
      result.current.viewProps.onPressSave();
    });

    expect(mockUpdateMeMutationState.mutate).not.toHaveBeenCalled();
  });

  it('calls mutate with phone and trimmed name/city when form is valid', () => {
    const { result } = renderHook(() => useEditContactsFlow({ copy: copy as any, navigation: navigation as any, screenBg: SCREEN_BG }));

    act(() => {
      result.current.viewProps.onPressSave();
    });

    expect(mockUpdateMeMutationState.mutate).toHaveBeenCalledTimes(1);
    expect(mockUpdateMeMutationState.mutate).toHaveBeenCalledWith(
      {
        name: 'Test',
        city: 'Tashkent',
        phone: '+998901234567',
      },
      expect.any(Object),
    );
  });

  it('sets saveErrorVisible when mutate reports onError', () => {
    mockUpdateMeMutationState.mutate.mockImplementation((_payload, opts) => {
      opts?.onError?.(new Error('network') as never);
    });

    const { result } = renderHook(() => useEditContactsFlow({ copy: copy as any, navigation: navigation as any, screenBg: SCREEN_BG }));

    act(() => {
      result.current.viewProps.onPressSave();
    });

    expect(result.current.saveErrorVisible).toBe(true);
  });

  it('sets savedVisible and clears fields when mutate reports onSuccess', () => {
    mockUpdateMeMutationState.mutate.mockImplementation((_payload, opts) => {
      opts?.onSuccess?.(undefined as never, undefined as never, undefined as never);
    });

    const { result } = renderHook(() => useEditContactsFlow({ copy: copy as any, navigation: navigation as any, screenBg: SCREEN_BG }));

    act(() => {
      result.current.viewProps.onPressSave();
    });

    expect(result.current.savedVisible).toBe(true);
    expect(result.current.viewProps.nameValue).toBe('Test');
    expect(result.current.viewProps.locationValue).toBe('Tashkent');

    act(() => {
      result.current.onCloseSaved();
    });

    expect(result.current.savedVisible).toBe(false);
    expect(result.current.viewProps.nameValue).toBe('');
    expect(result.current.viewProps.locationValue).toBe('');
  });
});

