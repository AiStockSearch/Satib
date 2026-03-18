import { i18n } from '@lingui/core';

import enCatalog from '@/locales/en';
import ruCatalog from '@/locales/ru';

export type AppLocale = 'ru' | 'en';

export const DEFAULT_LOCALE: AppLocale = 'ru';

i18n.load('ru', ruCatalog.messages);
i18n.load('en', enCatalog.messages);
i18n.activate(DEFAULT_LOCALE);

export { i18n };
