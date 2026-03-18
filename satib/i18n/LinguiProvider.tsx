import React from 'react';
import { I18nProvider } from '@lingui/react';

import { i18n } from './i18nInstance';

export function LinguiProvider({ children }: React.PropsWithChildren) {
  return <I18nProvider i18n={i18n}>{children}</I18nProvider>;
}
