import { toast } from '@backpackapp-io/react-native-toast';

jest.mock('@backpackapp-io/react-native-toast', () => {
  const toastFn = jest.fn(() => 'mock-toast-id');
  return {
    toast: Object.assign(toastFn, {
      success: jest.fn(),
      error: jest.fn(),
      loading: jest.fn(),
      dismiss: jest.fn(),
    }),
    ToastPosition: { BOTTOM: 2, TOP: 1 },
  };
});

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import {
  DEFAULT_BRIEF_HINT_TOAST_OPTIONS,
  showBriefHintToast,
} from './briefHintToast';

const bodyColor = appRestyleThemeLight.colors.body;

describe('showBriefHintToast', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows toast with default brief-hint options', () => {
    const id = showBriefHintToast('Скопировано');

    expect(id).toBe('mock-toast-id');
    expect(toast).toHaveBeenCalledWith('Скопировано', expect.objectContaining({
      position: DEFAULT_BRIEF_HINT_TOAST_OPTIONS.position,
      duration: DEFAULT_BRIEF_HINT_TOAST_OPTIONS.duration,
      animationType: 'fade',
    }));
  });

  it('merges overrides shallowly and deep-merges styles', () => {
    showBriefHintToast('Готово', {
      duration: 3000,
      styles: {
        text: { fontSize: 20 },
      },
    });

    expect(toast).toHaveBeenCalledWith(
      'Готово',
      expect.objectContaining({
        duration: 3000,
        styles: expect.objectContaining({
          text: expect.objectContaining({
            fontSize: 20,
            color: bodyColor,
          }),
        }),
      })
    );
  });

  it('works with empty overrides object', () => {
    showBriefHintToast('Без оверрайдов', {});

    expect(toast).toHaveBeenCalledWith(
      'Без оверрайдов',
      expect.objectContaining({
        position: DEFAULT_BRIEF_HINT_TOAST_OPTIONS.position,
        styles: expect.objectContaining({
          text: expect.objectContaining({
            color: bodyColor,
          }),
        }),
      })
    );
  });
});
