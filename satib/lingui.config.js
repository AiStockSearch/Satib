module.exports = {
  locales: ['ru', 'en', 'uz', 'kk', 'tg'],
  sourceLocale: 'ru',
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

