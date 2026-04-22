import { applyVehicleSelectionPatch } from '../vehicleCascadeState';

const keys = { yearKey: 'year', makeKey: 'brand', modelKey: 'model' };

describe('applyVehicleSelectionPatch', () => {
  it('setKind clears year, make, model', () => {
    const attrs = { year: '2020', brand: 'BMW', model: 'X5', other: 'x' };
    const next = applyVehicleSelectionPatch({ keys, attrs, action: { type: 'setKind' } });
    expect(next).toEqual({ year: '', brand: '', model: '', other: 'x' });
  });

  it('setYear clears make and model', () => {
    const attrs = { year: '2019', brand: 'Audi', model: 'A4' };
    const next = applyVehicleSelectionPatch({
      keys,
      attrs,
      action: { type: 'setYear', value: '2021' },
    });
    expect(next).toEqual({ year: '2021', brand: '', model: '' });
  });

  it('setMake clears model', () => {
    const attrs = { year: '2020', brand: 'VW', model: 'Golf' };
    const next = applyVehicleSelectionPatch({
      keys,
      attrs,
      action: { type: 'setMake', value: 'BMW' },
    });
    expect(next).toEqual({ year: '2020', brand: 'BMW', model: '' });
  });

  it('setModel only sets model', () => {
    const attrs = { year: '2020', brand: 'BMW', model: '' };
    const next = applyVehicleSelectionPatch({
      keys,
      attrs,
      action: { type: 'setModel', value: 'X3' },
    });
    expect(next).toEqual({ year: '2020', brand: 'BMW', model: 'X3' });
  });
});
