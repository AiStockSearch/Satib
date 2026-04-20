import { pruneDynamicAttributes } from '../pruneDynamicAttributes';

describe('pruneDynamicAttributes', () => {
  it('removes keys absent in next schema', () => {
    const out = pruneDynamicAttributes(
      { rooms: '2', brand: 'apple' },
      [{ key: 'rooms', type: 'select', label: 'Комнат', options: [{ id: '2', label: '2' }] }],
    );

    expect(out).toEqual({ rooms: '2' });
  });
});
