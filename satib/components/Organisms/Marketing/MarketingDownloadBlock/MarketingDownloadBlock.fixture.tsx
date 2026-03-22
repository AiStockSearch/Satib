/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingDownloadBlock } from './MarketingDownloadBlock';

export default {
  Default: () => (
    <MarketingDownloadBlock
      title="Скачивайте приложение!"
      subtitle="Находите лучшие предложения и размещайте свои объявления без лишних хлопот"
      appStoreLabel="App Store"
      googlePlayLabel="Google Play"
      onPressAppStore={() => undefined}
      onPressGooglePlay={() => undefined}
    />
  ),
  LongText: () => (
    <MarketingDownloadBlock
      title="Очень длинный заголовок, чтобы проверить переносы и центрирование"
      subtitle="Очень длинный подзаголовок, чтобы проверить переносы, устойчивость типографики и отсутствие визуальных артефактов в фоне."
      appStoreLabel="Очень длинная кнопка App Store"
      googlePlayLabel="Очень длинная кнопка Google Play"
      onPressAppStore={() => undefined}
      onPressGooglePlay={() => undefined}
    />
  ),
  ShortLabels: () => (
    <MarketingDownloadBlock
      title="Скачать"
      subtitle="Коротко"
      appStoreLabel="iOS"
      googlePlayLabel="Android"
      onPressAppStore={() => undefined}
      onPressGooglePlay={() => undefined}
    />
  ),
};

