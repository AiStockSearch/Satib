/* eslint-disable lingui/no-unlocalized-strings */
import { act, render } from '@testing-library/react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { faqData } from '../data';
import { FaqScreen } from '../Faq.connected';

let capturedProps: any;

jest.mock('../Faq.screen', () => ({
  FaqView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockParentNavigate = jest.fn();
const mockGetParent = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
    getParent: mockGetParent,
  }),
}));

describe('Faq.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
    mockCanGoBack.mockReturnValue(true);
    mockGetParent.mockReturnValue({ navigate: mockParentNavigate });
  });

  it('applies filtering only after search submit', () => {
    render(
      <LinguiProvider>
        <FaqScreen />
      </LinguiProvider>
    );

    expect(capturedProps.sections).toEqual(faqData.sections);

    act(() => {
      capturedProps.onChangeSearchQuery('приват');
    });
    expect(capturedProps.sections).toEqual(faqData.sections);

    act(() => {
      capturedProps.onSubmitSearch();
    });
    expect(capturedProps.sections).toHaveLength(1);
    expect(capturedProps.sections[0].id).toBe('privacy');
  });

  it('keeps a single expanded grouped item and resets it on section change', () => {
    render(
      <LinguiProvider>
        <FaqScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedProps.onToggleSection('my-profile');
    });
    expect(capturedProps.expandedSectionId).toBe('my-profile');
    expect(capturedProps.expandedGroupedItemId).toBeNull();

    act(() => {
      capturedProps.onToggleGroupedItem('my-profile-edit-message');
    });
    expect(capturedProps.expandedGroupedItemId).toBe('my-profile-edit-message');

    act(() => {
      capturedProps.onToggleGroupedItem('my-chat-password');
    });
    expect(capturedProps.expandedGroupedItemId).toBe('my-chat-password');

    act(() => {
      capturedProps.onToggleSection('phone-number');
    });
    expect(capturedProps.expandedSectionId).toBe('phone-number');
    expect(capturedProps.expandedGroupedItemId).toBeNull();
  });

  it('resets expanded grouped item to null after search submit', () => {
    render(
      <LinguiProvider>
        <FaqScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedProps.onToggleSection('my-profile');
    });
    act(() => {
      capturedProps.onToggleGroupedItem('my-profile-edit-message');
    });
    expect(capturedProps.expandedGroupedItemId).toBe('my-profile-edit-message');

    act(() => {
      capturedProps.onChangeSearchQuery('пароль');
    });
    expect(capturedProps.searchQuery).toBe('пароль');
    expect(capturedProps.expandedGroupedItemId).toBe('my-profile-edit-message');

    act(() => {
      capturedProps.onSubmitSearch();
    });

    expect(capturedProps.expandedGroupedItemId).toBeNull();
    expect(capturedProps.sections).toHaveLength(3);
    expect(capturedProps.sections.map((section: { id: string }) => section.id)).toEqual([
      'my-profile',
      'password',
      'security',
    ]);
    expect(capturedProps.sections[0].groupItems).toHaveLength(1);
    expect(capturedProps.sections[0].groupItems[0].id).toBe('my-chat-password');
    expect(capturedProps.sections[1].items).toHaveLength(1);
    expect(capturedProps.sections[1].id).toBe('password');
    expect(capturedProps.sections[2].items).toHaveLength(1);
    expect(capturedProps.sections[2].id).toBe('security');
  });

  it('routes support CTA through parent placeholder navigation', () => {
    render(
      <LinguiProvider>
        <FaqScreen />
      </LinguiProvider>
    );

    capturedProps.onPressSupportCta();

    expect(mockParentNavigate).toHaveBeenCalledWith(APP_ROUTER.Menu, {
      screen: APP_ROUTER.Placeholder,
      params: { feature: 'support', title: 'Служба поддержки' },
    });
  });

  it('falls back to chats when parent navigation is unavailable for support CTA', () => {
    mockGetParent.mockReturnValue(undefined);

    render(
      <LinguiProvider>
        <FaqScreen />
      </LinguiProvider>
    );

    capturedProps.onPressSupportCta();

    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Chats);
    expect(mockParentNavigate).not.toHaveBeenCalled();
  });

  it('navigates to Help when back is unavailable', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <FaqScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();

    expect(mockGoBack).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Help);
  });
});
