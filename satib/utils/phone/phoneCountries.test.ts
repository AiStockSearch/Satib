import { isPhoneComplete } from './formatPhone';
import { getPhoneCountry } from './phoneCountries';

describe('phoneCountries', () => {
  it('returns Tajikistan metadata by id', () => {
    expect(getPhoneCountry('tj')).toEqual(
      expect.objectContaining({
        id: 'tj',
        dialCode: '+992',
        nationalNumberLength: 9,
        placeholder: '+992 (XX) XXX-XX-XX',
      })
    );
  });

  it('validates Tajikistan complete phone length as 9 national digits', () => {
    const tj = getPhoneCountry('tj');

    expect(isPhoneComplete('90123456', tj)).toBe(false);
    expect(isPhoneComplete('901234567', tj)).toBe(true);
    expect(isPhoneComplete('9012345678', tj)).toBe(false);
  });
});
