import React from 'react';

import { svg } from '@/components/Modal/PaymentMethodModal/svg';
import { SvgXml } from 'react-native-svg';

export type PaymentIconId = 'wallet' | 'paynet' | 'click' | 'payme';

export function renderPaymentMethodIcon(id: PaymentIconId): React.ReactNode {
  if (id === 'wallet') return <SvgXml xml={svg.wallet} width={20} height={20} />;
  if (id === 'paynet') return <SvgXml xml={svg.paynet} width={20} height={20} />;
  if (id === 'click') return <SvgXml xml={svg.click} width={20} height={20} />;
  return <SvgXml xml={svg.payme} width={20} height={20} />;
}

