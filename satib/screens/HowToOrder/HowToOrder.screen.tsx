import React from 'react';

import { HowToOrderContent, type HowToOrderContentProps } from './components/HowToOrderContent';

export type HowToOrderViewProps = HowToOrderContentProps;

export function HowToOrderView(props: HowToOrderViewProps) {
  return <HowToOrderContent {...props} />;
}
