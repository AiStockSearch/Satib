import { i18n } from '@lingui/core';

import enCatalog from '@/locales/en';
import ruCatalog from '@/locales/ru';
import kkCatalog from '@/locales/kk';
import tgCatalog from '@/locales/tg';
import uzCatalog from '@/locales/uz';

export type AppLocale = 'ru' | 'en' | 'uz' | 'kk' | 'tg';

export const DEFAULT_LOCALE: AppLocale = 'ru';

i18n.load('ru', ruCatalog.messages);
i18n.load('en', enCatalog.messages);
i18n.load('uz', uzCatalog.messages);
i18n.load('kk', kkCatalog.messages);
i18n.load('tg', tgCatalog.messages);
i18n.activate(DEFAULT_LOCALE);

export { i18n };
