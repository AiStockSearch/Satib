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
  isNotFoundError: () => false,
  formVmToUpsertRequisitesPayload: (vm: any) => vm,
  requisitesResponseToFormVm: jest.fn(),
  useUpsertRequisitesMutation: () => ({
    mutateAsync: jest.fn(async (payload: any) => payload),
  }),
  useUserMeQuery: () => mockMeQueryResult,
  useUserRequisitesQuery: () => mockRequisitesQueryResult,
}));

describe('useRequisitesSettingsFlow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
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

    expect(mockNavigate).toHaveBeenCalledWith('Home', { screen: 'Home' });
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
});

