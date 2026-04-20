import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { LegalFooter } from '@/components/Organisms/LegalFooter/LegalFooter';
import { vs } from '@/utils/scale';

import { IMPORTANT_BULLETS, STEP_CARDS } from './HowToOrder.data';
import { HowToOrderStepSection } from './HowToOrderStepSection';
import { InfoNote } from './InfoNote';
import { HOME_HEADER_CHROME_BG } from '@/constants/homeHeaderChrome';
import { AppHeader } from '@/wrapper/AppHeader/AppHeader';
import { colors as colorsConstants } from '@/constants/Colors';
type HowToOrderContentProps = {
  title: string;
  supportTitle: string;
  supportDescription: string;
  supportButtonLabel: string;
  onPressBack: () => void;
};
export type { HowToOrderContentProps };

export function HowToOrderContent(props: HowToOrderContentProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () => StyleSheet.create({ page: { backgroundColor: HOME_HEADER_CHROME_BG } }),
    [colors.staticInfoScreenCanvas]
  );
  return (
    <>
    <AppHeader
      title=""
      canGoBack={true}
      onPressBack={props.onPressBack}
      backgroundColor={colorsConstants.mainColor.background}
      actionGlyphTint={colorsConstants.mainColor.text} 
            mode='title'
      withoutInsets={true}
      rightActions={[
        {
          key: 'support',
          testID: 'how-to-order-support-button',
          accessibilityLabel: 'Служба поддержки',
          icon: { ios: 'questionmark.circle', android: 'help', web: 'help' } as const,
          onPress: () => undefined,
        },
      ]}
    />
    <ScrollView style={[styles.page, themed.page]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <InfoNote text='На нашем сайте нет корзины и автоматической системы оформления заказа. Чтобы приобрести товар, вам нужно связаться с продавцом напрямую и договориться обо всех деталях. Ниже мы подробно объясним, как это сделать.' />

      {STEP_CARDS.map((card) => (
        <HowToOrderStepSection key={card.title} title={card.title} description={card.description} bullets={card.bullets} />
      ))}

      <HowToOrderStepSection title='5. Важные моменты' bullets={IMPORTANT_BULLETS} />

      <InfoNote text='Свяжитесь с продавцом, уточните все детали и только после этого совершайте покупку. Это поможет избежать недоразумений и получить товар в лучшем виде.' />

      {/* <HowToOrderSupportCard title={props.supportTitle} description={props.supportDescription} buttonLabel={props.supportButtonLabel} /> */}

      <LegalFooter />
    </ScrollView>
    </>

  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    paddingTop: vs(44),
  },
});
