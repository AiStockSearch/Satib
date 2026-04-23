import React from 'react';
import { SvgXml } from 'react-native-svg';

import type { AppHeaderAction } from '@/wrapper/AppHeader';

/** Filled home (ex-`house.fill`). */
const LISTING_WIZARD_HEADER_HOME_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z"/></svg>`;

/** Close mark (ex-`xmark`). */
const LISTING_WIZARD_HEADER_CLOSE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>`;

export function buildListingWizardGoHomeHeaderAction(input: {
  stepIndex: number;
  headerHomeAccessibilityLabel: string;
  onPressHeaderHome: () => void;
}): AppHeaderAction {
  const { stepIndex, headerHomeAccessibilityLabel, onPressHeaderHome } = input;
  return {
    key: 'go-home',
    accessibilityLabel: headerHomeAccessibilityLabel,
    renderIcon: ({ tintColor, size }) => (
      <SvgXml
        xml={stepIndex === 0 ? LISTING_WIZARD_HEADER_HOME_SVG : LISTING_WIZARD_HEADER_CLOSE_SVG}
        width={size}
        height={size}
        color={tintColor}
      />
    ),
    onPress: onPressHeaderHome,
    testID: 'listing-wizard-header-home',
  };
}
