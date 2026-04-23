import type { ImageSourcePropType } from 'react-native';
import type { ReactNode } from 'react';

export type ModalCloseButtonVariant = 'label' | 'icon';

export type ModalHeaderProps = {
  title: string;
  subtitle?: string;
  /** Уменьшает визуальный вес заголовка (вложенные формы / карта). */
  titleEmphasis?: 'default' | 'subdued';
  showCloseButton?: boolean;
  closeLabel?: string;
  /** По умолчанию текст «Закрыть»; `icon` — крестик (expo-symbols), для bottom sheet «Действия». */
  closeButtonVariant?: ModalCloseButtonVariant;
  onClose?: () => void;
  testIDPrefix?: string;
  /** Полный `testID` кнопки закрытия; иначе `${testIDPrefix}-close-button` при заданном `testIDPrefix`. */
  closeButtonTestID?: string;
};

export type ModalButtonSize = 'sm' | 'md';
export type ModalButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';

export type ModalButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  size?: ModalButtonSize;
  variant?: ModalButtonVariant;
  fullWidth?: boolean;
  testID?: string;
};

export type ModalStateKind = 'empty' | 'error' | 'loading';

export type ModalStateProps = {
  kind: ModalStateKind;
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  testIDPrefix?: string;
  /**
   * Необязательный контекст для dev-only UI логов (см. `core/logger/uiLog`).
   * Используется для диагностики паттерна loading/error/empty в модалках.
   */
  logContext?: {
    screen?: string;
    reason?: string;
  };
};

export type ModalOptionLeadingType = 'none' | 'icon' | 'avatar' | 'image';

export type ModalOptionLeading =
  | { type: 'none' }
  | { type: 'icon'; icon: ReactNode }
  | { type: 'avatar'; avatarText?: string; avatarImage?: ImageSourcePropType }
  | { type: 'image'; image: ImageSourcePropType };

export type ModalOptionItem = {
  id: string;
  label: string;
  subtitle?: string;
  trailingText?: string;
  trailingCount?: number;
  /**
   * По умолчанию числовой trailing `0` скрывает счётчик и делает строку disabled (см. `ModalOptionRow`).
   * Для фильтров со счётчиками, где `0` — валидное значение и строка должна быть кликабельна.
   */
  suppressZeroCountDisabled?: boolean;
  disabled?: boolean;
  destructive?: boolean;
  leading?: ModalOptionLeading;
};
