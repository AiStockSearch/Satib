const FONT_FAMILY_BY_KEY = {
  spaceMono: 'SpaceMono',
  interRegular: 'InterRegular',
  interItalic: 'InterItalic',
  interLight: 'InterLight',
  interLightItalic: 'InterLightItalic',
  interThin: 'InterThin',
  interThinItalic: 'InterThinItalic',
  interMedium: 'InterMedium',
  interMediumItalic: 'InterMediumItalic',
  interSemiBold: 'InterSemiBold',
  interSemiBoldItalic: 'InterSemiBoldItalic',
  interBold: 'InterBold',
  interBoldItalic: 'InterBoldItalic',
  interBlack: 'InterBlack',
  interBlackItalic: 'InterBlackItalic',
  interExtraLight: 'InterExtraLight',
  interExtraLightItalic: 'InterExtraLightItalic',
  interExtraBold: 'InterExtraBold',
  interExtraBoldItalic: 'InterExtraBoldItalic',
  interDisplayRegular: 'InterDisplayRegular',
  interDisplayItalic: 'InterDisplayItalic',
  interDisplayLight: 'InterDisplayLight',
  interDisplayLightItalic: 'InterDisplayLightItalic',
  interDisplayThin: 'InterDisplayThin',
  interDisplayThinItalic: 'InterDisplayThinItalic',
  interDisplayMedium: 'InterDisplayMedium',
  interDisplayMediumItalic: 'InterDisplayMediumItalic',
  interDisplaySemiBold: 'InterDisplaySemiBold',
  interDisplaySemiBoldItalic: 'InterDisplaySemiBoldItalic',
  interDisplayBold: 'InterDisplayBold',
  interDisplayBoldItalic: 'InterDisplayBoldItalic',
  interDisplayBlack: 'InterDisplayBlack',
  interDisplayBlackItalic: 'InterDisplayBlackItalic',
  interDisplayExtraLight: 'InterDisplayExtraLight',
  interDisplayExtraLightItalic: 'InterDisplayExtraLightItalic',
  interDisplayExtraBold: 'InterDisplayExtraBold',
  interDisplayExtraBoldItalic: 'InterDisplayExtraBoldItalic',
} as const;

export const FONT_FAMILY = Object.freeze(FONT_FAMILY_BY_KEY);

type FontFamilyKey = keyof typeof FONT_FAMILY_BY_KEY;
export type FontFamilyToken = FontFamilyKey;

export const FONT_FAMILY_KEYS = Object.freeze({
  SpaceMono: FONT_FAMILY.spaceMono,
  InterRegular: FONT_FAMILY.interRegular,
  InterItalic: FONT_FAMILY.interItalic,
  InterLight: FONT_FAMILY.interLight,
  InterLightItalic: FONT_FAMILY.interLightItalic,
  InterThin: FONT_FAMILY.interThin,
  InterThinItalic: FONT_FAMILY.interThinItalic,
  InterMedium: FONT_FAMILY.interMedium,
  InterMediumItalic: FONT_FAMILY.interMediumItalic,
  InterSemiBold: FONT_FAMILY.interSemiBold,
  InterSemiBoldItalic: FONT_FAMILY.interSemiBoldItalic,
  InterBold: FONT_FAMILY.interBold,
  InterBoldItalic: FONT_FAMILY.interBoldItalic,
  InterBlack: FONT_FAMILY.interBlack,
  InterBlackItalic: FONT_FAMILY.interBlackItalic,
  InterExtraLight: FONT_FAMILY.interExtraLight,
  InterExtraLightItalic: FONT_FAMILY.interExtraLightItalic,
  InterExtraBold: FONT_FAMILY.interExtraBold,
  InterExtraBoldItalic: FONT_FAMILY.interExtraBoldItalic,
  InterDisplayRegular: FONT_FAMILY.interDisplayRegular,
  InterDisplayItalic: FONT_FAMILY.interDisplayItalic,
  InterDisplayLight: FONT_FAMILY.interDisplayLight,
  InterDisplayLightItalic: FONT_FAMILY.interDisplayLightItalic,
  InterDisplayThin: FONT_FAMILY.interDisplayThin,
  InterDisplayThinItalic: FONT_FAMILY.interDisplayThinItalic,
  InterDisplayMedium: FONT_FAMILY.interDisplayMedium,
  InterDisplayMediumItalic: FONT_FAMILY.interDisplayMediumItalic,
  InterDisplaySemiBold: FONT_FAMILY.interDisplaySemiBold,
  InterDisplaySemiBoldItalic: FONT_FAMILY.interDisplaySemiBoldItalic,
  InterDisplayBold: FONT_FAMILY.interDisplayBold,
  InterDisplayBoldItalic: FONT_FAMILY.interDisplayBoldItalic,
  InterDisplayBlack: FONT_FAMILY.interDisplayBlack,
  InterDisplayBlackItalic: FONT_FAMILY.interDisplayBlackItalic,
  InterDisplayExtraLight: FONT_FAMILY.interDisplayExtraLight,
  InterDisplayExtraLightItalic: FONT_FAMILY.interDisplayExtraLightItalic,
  InterDisplayExtraBold: FONT_FAMILY.interDisplayExtraBold,
  InterDisplayExtraBoldItalic: FONT_FAMILY.interDisplayExtraBoldItalic,
} as const);

export type FontFamilyKeyPascal = keyof typeof FONT_FAMILY_KEYS;

const ALIAS_TO_KEY: Record<string, FontFamilyKey> = {
  inter: 'interRegular',
  interregular: 'interRegular',
  intermedium: 'interMedium',
  intersemibold: 'interSemiBold',
  interbold: 'interBold',
  interdisplay: 'interDisplayRegular',
  interdisplayregular: 'interDisplayRegular',
  interdisplaymedium: 'interDisplayMedium',
  spacemono: 'spaceMono',
  monospace: 'spaceMono',
};

function normalize(input: string): string {
  return input.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

export function resolveFontFamilyKey(input: string, fallback: FontFamilyKey = 'interRegular'): FontFamilyKey {
  if (!input) return fallback;

  const exactKey = input as FontFamilyKey;
  if (exactKey in FONT_FAMILY_BY_KEY) return exactKey;

  const normalized = normalize(input);
  const aliasMatch = ALIAS_TO_KEY[normalized];
  if (aliasMatch) return aliasMatch;

  const keyMatch = (Object.keys(FONT_FAMILY_BY_KEY) as FontFamilyKey[]).find((key) => normalize(key) === normalized);
  if (keyMatch) return keyMatch;

  const valueMatch = (Object.entries(FONT_FAMILY_BY_KEY) as [FontFamilyKey, string][]).find(
    ([, value]) => normalize(value) === normalized,
  );
  if (valueMatch) return valueMatch[0];

  return fallback;
}

export function resolveFontFamily(input: string, fallback: FontFamilyKey = 'interRegular'): string {
  const key = resolveFontFamilyKey(input, fallback);
  return FONT_FAMILY_BY_KEY[key];
}
