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
  Blue: () => <PrimaryCtaButton label='Получить смс' onPress={() => undefined} palette='blue' />,
  BlueLoading: () => <PrimaryCtaButton label='Получить смс' onPress={() => undefined} palette='blue' loading />,
  BlueDisabled: () => <PrimaryCtaButton label='Получить смс' onPress={() => undefined} palette='blue' disabled />,
  Green: () => <PrimaryCtaButton label='Подробнее' onPress={() => undefined} palette='green' />,
  Grey: () => <PrimaryCtaButton label='Отмена' onPress={() => undefined} palette='grey' />,
  Red: () => <PrimaryCtaButton label='Деактивировать' onPress={() => undefined} palette='red' />,
  CustomTestId: () => (
    <PrimaryCtaButton label='CTA' onPress={() => undefined} testID='custom-primary-cta' />
  ),
};
