import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

/**
 * Единая точка входа для масштабирования размеров (dp) по всему приложению.
 *
 * - s  : scale (горизонтальные размеры/ширины)
 * - vs : verticalScale (высоты/вертикальные отступы)
 * - ms : moderateScale (шрифты/радиусы/универсальные размеры)
 */
export const s = (value: number) => scale(value);
export const vs = (value: number) => verticalScale(value);
export const ms = (value: number, factor = 0.5) => moderateScale(value, factor);
