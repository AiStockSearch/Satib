/* eslint-disable lingui/no-unlocalized-strings */
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { PaidServicesFlowProvider } from '@/screens/PaidServices/flow/PaidServicesFlowContext';
import { PAID_SERVICES_FLOW_ROUTER } from '@/screens/PaidServices/flow/PaidServicesFlowRouter';

import { PaidServicesPackagesScreen } from './PaidServicesPackages.connected';

let capturedProps: import('./PaidServicesPackages.types').PaidServicesPackagesViewProps | undefined;

jest.mock('./PaidServicesPackages.screen', () => ({
  PaidServicesPackagesView: (props: import('./PaidServicesPackages.types').PaidServicesPackagesViewProps) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useFocusEffect: (cb: () => void | (() => void)) => {
    cb();
  },
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 34, left: 0, right: 0 }),
}));

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        settingsScreenCanvas: '#f5f5f5',
      },
    }),
  };
});

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

jest.mock('@/core/logger', () => ({
  uiLogInfo: jest.fn(),
  uiLogWarn: jest.fn(),
}));

function renderPackages() {
  return render(
    <LinguiProvider>
      <PaidServicesFlowProvider>
        <PaidServicesPackagesScreen />
      </PaidServicesFlowProvider>
    </LinguiProvider>,
  );
}

describe('PaidServicesPackages.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized title, eight package rows, and proceed label', () => {
    mockCanGoBack.mockReturnValue(true);

    renderPackages();

    expect(capturedProps?.copy.title).toBe('Платные услуги');
    expect(capturedProps?.rows).toHaveLength(8);
    expect(capturedProps?.rows[1]?.selected).toBe(true);
    expect(capturedProps?.copy.proceedLabel).toBe('Перейти к продвижению');
    expect(capturedProps?.promoBannerMessage).toBe('Чем больше количество, тем дешевле');
    expect(capturedProps?.stateModel.status).toBe('content');
    expect(capturedProps?.customStyles.screen).toBeDefined();
  });

  it('builds package labels via pluralized i18n strings', () => {
    renderPackages();

    expect(capturedProps?.rows[0]?.title).toBe('1 объявление');
    expect(capturedProps?.rows[1]?.title).toBe('2 объявления');
    expect(capturedProps?.rows[3]?.title).toBe('5 объявлений');
    expect(capturedProps?.copy.footerSummaryLeft).toBe('Итого за 2 объявления');
  });

  it('goBack when back pressed and canGoBack', () => {
    mockCanGoBack.mockReturnValue(true);

    renderPackages();

    capturedProps?.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to promotion when terms accepted and CTA pressed', () => {
    mockCanGoBack.mockReturnValue(true);

    renderPackages();

    act(() => {
      capturedProps?.onToggleTerms();
    });
    expect(capturedProps?.termsAccepted).toBe(true);
    expect(capturedProps?.proceedDisabled).toBe(false);

    act(() => {
      capturedProps?.onPressProceed();
    });

    expect(mockNavigate).toHaveBeenCalledWith(PAID_SERVICES_FLOW_ROUTER.Promotion);
  });
});
