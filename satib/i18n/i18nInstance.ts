import { i18n, type Messages } from '@lingui/core';

import enCatalog from '@/locales/en';
import ruCatalog from '@/locales/ru';
import kkCatalog from '@/locales/kk';
import tgCatalog from '@/locales/tg';
import uzCatalog from '@/locales/uz';

export type AppLocale = 'ru' | 'en' | 'uz' | 'kk' | 'tg';

export const DEFAULT_LOCALE: AppLocale = 'ru';

/** Lingui mutates catalogs at runtime; Metro/Hermes may freeze compiled JSON — deep-clone first. */
function mutableMessages(messages: Messages): Messages {
  return JSON.parse(JSON.stringify(messages)) as Messages;
}

i18n.load('ru', mutableMessages(ruCatalog.messages));
i18n.load('en', mutableMessages(enCatalog.messages));
i18n.load('uz', mutableMessages(uzCatalog.messages));
i18n.load('kk', mutableMessages(kkCatalog.messages));
i18n.load('tg', mutableMessages(tgCatalog.messages));
i18n.activate(DEFAULT_LOCALE);

export { i18n };
