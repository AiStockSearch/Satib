import React from 'react';
import { Svg, Circle, Path } from 'react-native-svg';

export function ClickPaymentIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Circle cx={10} cy={10} r={9} fill="#1E73EF" />
      <Path
        d="M12.8 6.7C11.9 6.1 10.9 5.8 9.9 5.8C7.3 5.8 5.2 7.9 5.2 10.5C5.2 13.1 7.3 15.2 9.9 15.2C10.9 15.2 11.9 14.9 12.8 14.3"
        stroke="#FFFFFF"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Path d="M12.2 10L15 10" stroke="#FFFFFF" strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}
