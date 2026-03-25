import React from 'react';
import { ScrollView, View } from 'react-native';

import { MarketingAboutBlock } from './MarketingAboutBlock/MarketingAboutBlock';
import { MarketingDownloadBlock } from './MarketingDownloadBlock/MarketingDownloadBlock';
import { MarketingValuesBlock } from './MarketingValuesBlock/MarketingValuesBlock';

export default {
  PagePreview: () => (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <MarketingAboutBlock
        pill='О компании'
        title={'Ваша надежная платформа\nдля размещения и поиска\nобъявлений!'}
        description='Satib — это место, где вы можете найти все, что вам нужно, и предложить свои товары и услуги другим.'
        ctaLabel='К покупкам'
        onPressCta={() => undefined}
      />

      <View style={{ height: 16 }} />

      <MarketingValuesBlock
        title='Наши ценности'
        subtitle='Почему Satib выбирают'
        items={[
          { title: 'Безопасность', description: 'Мы заботимся о безопасности пользователей и их сделок.' },
          { title: 'Удобство', description: 'Простой и понятный интерфейс для быстрого поиска.' },
          { title: 'Доступность', description: 'Большой выбор товаров и услуг на любой вкус.' },
        ]}
        testID='cosmos-marketing-values'
      />

      <MarketingDownloadBlock
        title='Скачайте приложение'
        subtitle='Покупайте и продавайте быстрее в мобильном приложении'
        appStoreLabel='App Store'
        googlePlayLabel='Google Play'
        onPressAppStore={() => undefined}
        onPressGooglePlay={() => undefined}
      />
    </ScrollView>
  ),
  ValuesEmpty: () => (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <MarketingValuesBlock title='Наши ценности' subtitle='Почему Satib выбирают' items={[]} testID='cosmos-marketing-values' />
    </ScrollView>
  ),
};

