import { getCardBg } from './HomeSubcategoriesHorizontalGridCarousel.utils';

describe('getCardBg', () => {
  it('uses fixed palette for mapped category labels', () => {
    expect(getCardBg('1', 'Транспорт')).toBe('#EFF4FF');
    expect(getCardBg('2', 'Работа')).toBe('#E8F6FF');
    expect(getCardBg('3', 'Недвижимость')).toBe('#EEFAE1');
    expect(getCardBg('4', 'Услуги')).toBe('#FFF4F4');
  });

  it('falls back to generated palette for unknown labels', () => {
    const first = getCardBg('abc', 'Неизвестная категория');
    const second = getCardBg('abc', 'Неизвестная категория');
    expect(first).toBe(second);
    expect(first.startsWith('rgb(')).toBe(true);
  });
});
