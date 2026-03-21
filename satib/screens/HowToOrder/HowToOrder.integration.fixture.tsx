import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HowToOrderView } from './HowToOrder.screen';

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

const defaultCopy = {
  title: 'Как сделать заказ',
  supportTitle: 'Не нашли ответ?',
  supportDescription:
    'Если вы не нашли ответа на свой вопрос в чат-боте, обратитесь за помощью в Службу поддержки',
  supportButtonLabel: 'Служба поддержки',
};

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <HowToOrderView {...defaultCopy} onPressBack={() => undefined} />
      </View>
    </WithProviders>
  ),
};
