export type MapClusterBubbleMarkerProps = {
  /** Число объявлений в кластере. */
  count: number;
  /** Строка цены справа, напр. «от 2,5 млн сум». */
  priceSummary: string;
  /** Ширина в dp; высота считается по пропорции 159:54. */
  widthDp?: number;
  testID?: string;
};
