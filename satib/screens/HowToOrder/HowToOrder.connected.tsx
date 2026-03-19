import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';

import { HowToOrderView } from './HowToOrder.screen';

export function HowToOrderScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation();

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  return (
    <HowToOrderView
      title={i18n._(t`Как сделать заказ`)}
      onPressBack={onPressBack}
      supportTitle={i18n._(t`Не нашли ответ?`)}
      supportDescription={i18n._(
        t`Если вы не нашли ответа на свой вопрос в чат-боте, обратитесь за помощью в Службу поддержки`
      )}
      supportButtonLabel={i18n._(t`Служба поддержки`)}
    />
  );
}
