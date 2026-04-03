/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook, waitFor } from '@testing-library/react-native';

import { useRequisitesSettingsFlow } from './useRequisitesSettingsFlow';
import { i18n } from '@/i18n/i18nInstance';

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
const mockCanGoBack = jest.fn(() => true);

const mockMeQueryResult = { data: { phone: '+998901234567' } };
const mockRequisitesQueryError = { status: 403 };
const mockRequisitesQueryResult = {
  data: undefined,
  isFetched: true,
  isError: true,
  error: mockRequisitesQueryError,
};
const mockMutateAsync = jest.fn(async (payload: any) => payload);
const mockRequisitesResponseToFormVm = jest.fn((row: any) => row);

jest.mock('@/navigation/auth/AuthContext', () => ({
  useAuth: () => ({ isSignedIn: true }),
}));

jest.mock('./requisitesPhoneModel', () => ({
  useRequisitesPhoneModel: () => ({
    countryId: 'uz',
    digits: '',
    country: { dialCode: '+998', nationalNumberLength: 9 },
    setFromE164Like: jest.fn(),
    setCountry: jest.fn(),
    setDigits: jest.fn(),
  }),
}));

jest.mock('@/api/users', () => ({
  isForbiddenError: (err: any) => err?.status === 403,
  formVmToUpsertRequisitesPayload: (vm: any) => vm,
  requisitesResponseToFormVm: (row: any) => mockRequisitesResponseToFormVm(row),
  useUpsertRequisitesMutation: () => ({
    mutateAsync: mockMutateAsync,
  }),
  useUserMeQuery: () => mockMeQueryResult,
  useUserRequisitesQuery: () => mockRequisitesQueryResult,
}));

describe('useRequisitesSettingsFlow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockMutateAsync.mockReset();
    mockMutateAsync.mockImplementation(async (payload: any) => payload);
    mockRequisitesResponseToFormVm.mockReset();
    mockRequisitesResponseToFormVm.mockImplementation((row: any) => row);
    mockRequisitesQueryResult.error = mockRequisitesQueryError;
    (mockRequisitesQueryResult as any).isError = true;
    (mockRequisitesQueryResult as any).isFetched = true;
  });

  it('opens forbidden modal when requisites load is forbidden', async () => {
    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));

    await waitFor(() => {
      expect(result.current.modals.forbidden.visible).toBe(true);
    });
  });

  it('does not open forbidden modal when requisites error is not forbidden', async () => {
    mockRequisitesQueryResult.error = { status: 500 };
    (mockRequisitesQueryResult as any).isError = true;
    (mockRequisitesQueryResult as any).isFetched = true;

    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));

    await waitFor(() => {
      expect(result.current.modals.forbidden.visible).toBe(false);
    });
  });

  it('onPressBack calls goBack when navigation canGoBack', () => {
    mockCanGoBack.mockReturnValueOnce(true);

    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));
    result.current.viewProps.onPressBack();

    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('onPressBack navigates to Home when cannot go back', () => {
    mockCanGoBack.mockReturnValueOnce(false);

    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));
    result.current.viewProps.onPressBack();

    expect(mockNavigate).toHaveBeenCalledWith('Home', { screen: 'HomeFeed' });
  });

  it('onPressCityRegion is blocked when forbidden (does not dismiss keyboard, does not open modal)', () => {
    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));
    act(() => {
      result.current.viewProps.onPressCityRegion();
    });

    expect(result.current.modals.location.visible).toBe(false);
  });

  it('maps backend validation error to localized field message', async () => {
    (mockRequisitesQueryResult as any).isError = false;
    (mockRequisitesQueryResult as any).isFetched = true;
    mockRequisitesQueryResult.error = undefined as any;
    mockMutateAsync.mockRejectedValueOnce({
      isAxiosError: true,
      response: {
        status: 400,
        data: {
          errors: [{ field: 'inn', message: 'inn_invalid' }],
        },
      },
    });

    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));

    act(() => {
      result.current.viewProps.onChangeField('companyName', 'Test LLC');
      result.current.viewProps.onChangeField('legalAddress', 'Tashkent, Main st');
      result.current.viewProps.onChangeField('index', '100000');
      result.current.handlers.onSelectLocation('Tashkent');
      result.current.viewProps.onChangeField('egghul', '1234567890');
      result.current.viewProps.onChangeField('inn', '123456789');
      result.current.viewProps.onChangeField('contactPerson', 'Ivan Petrov');
      result.current.viewProps.onChangePhoneDigits('901234567');
      result.current.viewProps.onChangeField('email', 'test@example.com');
    });

    await waitFor(() => {
      expect(result.current.viewProps.values.companyName).toBe('Test LLC');
    });

    act(() => {
      result.current.viewProps.onPressSave();
    });

    await waitFor(() => {
      expect(result.current.viewProps.errors?.inn).toBe('ИНН должен содержать 9–12 цифр');
    });
    expect(result.current.modals.saveError.visible).toBe(false);
  });

  it('calls mutateAsync again on second save after first success', async () => {
    (mockRequisitesQueryResult as any).isError = false;
    (mockRequisitesQueryResult as any).isFetched = true;
    mockRequisitesQueryResult.error = undefined as any;
    mockMutateAsync.mockImplementation(async (payload: any) => payload);

    const navigation = {
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: mockCanGoBack,
    } as any;

    const { result } = renderHook(() => useRequisitesSettingsFlow({ i18n, navigation }));

    const fillValidForm = () => {
      act(() => {
        result.current.viewProps.onChangeField('companyName', 'Test LLC');
        result.current.viewProps.onChangeField('legalAddress', 'Tashkent, Main st');
        result.current.viewProps.onChangeField('index', '100000');
        result.current.handlers.onSelectLocation('Tashkent');
        result.current.viewProps.onChangeField('egghul', '1234567890');
        result.current.viewProps.onChangeField('inn', '123456789');
        result.current.viewProps.onChangeField('contactPerson', 'Ivan Petrov');
        result.current.viewProps.onChangePhoneDigits('901234567');
        result.current.viewProps.onChangeField('email', 'test@example.com');
      });
    };

    fillValidForm();

    await waitFor(() => {
      expect(result.current.viewProps.values.companyName).toBe('Test LLC');
    });

    await act(async () => {
      result.current.viewProps.onPressSave();
    });

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledTimes(1);
    });

    await act(async () => {
      result.current.viewProps.onPressSave();
    });

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledTimes(2);
    });
  });
});

