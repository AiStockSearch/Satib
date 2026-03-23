import React from 'react';
import { Svg, Path, Rect } from 'react-native-svg';

export function WalletPaymentIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Rect x={2} y={4} width={16} height={12} rx={4} fill="#F3E8D2" />
      <Path d="M12.5 9.5H16V12H12.5C11.81 12 11.25 11.44 11.25 10.75C11.25 10.06 11.81 9.5 12.5 9.5Z" fill="#A06A2D" />
      <Path d="M4 7.5H11.5" stroke="#A06A2D" strokeWidth={1.4} strokeLinecap="round" />
    </Svg>
  );
}
