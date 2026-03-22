import type { ReactNode } from 'react';

export type IllustratedEmptyStateProps = {
  title: string;
  subtitle: string;
  /** Идентификатор для тестов / Maestro. */
  testID?: string;
  /**
   * Визуал над заголовком: SVG (`react-native-svg`), `Image`, `SymbolView` и т.д.
   * Не передавайте — останутся только заголовок и подзаголовок.
   */
  illustration?: ReactNode;
  /**
   * Округлая подложка под иллюстрацию (как в макете). Имеет смысл при заданном `illustration`.
   * @default true
   */
  illustrationBackdrop?: boolean;
};
