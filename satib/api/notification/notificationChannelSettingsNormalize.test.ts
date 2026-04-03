import {
  isEmptySettingsResponseBody,
  normalizeNotificationChannelSettingsDto,
} from './notificationChannelSettingsNormalize';

describe('normalizeNotificationChannelSettingsDto', () => {
  it.each([
    ['null', null, { emailEnabled: false, smsEnabled: false, pushEnabled: false }],
    ['array', [], { emailEnabled: false, smsEnabled: false, pushEnabled: false }],
    [
      'camelCase',
      { emailEnabled: true, smsEnabled: false, pushEnabled: true },
      { emailEnabled: true, smsEnabled: false, pushEnabled: true },
    ],
    [
      'snake_case',
      { email_enabled: true, sms_enabled: true, push_enabled: false },
      { emailEnabled: true, smsEnabled: true, pushEnabled: false },
    ],
    [
      'camel preferred when both keys exist',
      { emailEnabled: false, email_enabled: true, smsEnabled: true, sms_enabled: false, pushEnabled: true, push_enabled: false },
      { emailEnabled: false, smsEnabled: true, pushEnabled: true },
    ],
  ])('maps %s', (_label, raw, expected) => {
    expect(normalizeNotificationChannelSettingsDto(raw)).toEqual(expected);
  });
});

describe('isEmptySettingsResponseBody', () => {
  it('true for null/undefined/empty object/string', () => {
    expect(isEmptySettingsResponseBody(null)).toBe(true);
    expect(isEmptySettingsResponseBody(undefined)).toBe(true);
    expect(isEmptySettingsResponseBody({})).toBe(true);
    expect(isEmptySettingsResponseBody('')).toBe(true);
  });

  it('false for object with keys', () => {
    expect(isEmptySettingsResponseBody({ a: 1 })).toBe(false);
    expect(isEmptySettingsResponseBody({ email_enabled: false })).toBe(false);
  });
});
