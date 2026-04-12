import { s } from '@/utils/scale';

/** Горизонтальная позиция плавающей CTA «+» относительно таббара (контейнер с `left: 20`, `right: 20`). */
export function computeFloatingCtaLeft(windowWidth: number): number {
  return (windowWidth - s(44) - 40) / 2;
}
