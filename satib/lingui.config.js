import { formatter } from "@lingui/format-json"

module.exports = {
  locales: ['ru', 'en', 'uz', 'kk', 'tg'],
  sourceLocale: 'ru',
  format: formatter({ style: 'lingui' }),
  catalogs: [
    {
      path: 'locales/{locale}',
      include: [
        './components/**/*.{ts,tsx}',
        './navigation/**/*.{ts,tsx}',
        './screens/**/*.{ts,tsx}',
        './hooks/**/*.{ts,tsx}',
        './utils/**/*.{ts,tsx}',
        './i18n/**/*.{ts,tsx}',
        './wrapper/**/*.{ts,tsx}',
      ],
    },
  ],
};

