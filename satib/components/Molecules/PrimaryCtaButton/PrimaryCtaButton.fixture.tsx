import React from 'react';

import { PrimaryCtaButton } from './PrimaryCtaButton';

export default {
  Default: () => <PrimaryCtaButton label='Вернуться на главную' onPress={() => undefined} />,
  LongLabel: () => (
    <PrimaryCtaButton
      label='Очень длинный текст кнопки для проверки устойчивости верстки'
      onPress={() => undefined}
    />
  ),
  CustomTestId: () => (
    <PrimaryCtaButton label='CTA' onPress={() => undefined} testID='custom-primary-cta' />
  ),
};
