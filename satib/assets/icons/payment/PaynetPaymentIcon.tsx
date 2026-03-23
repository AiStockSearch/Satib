import React from 'react';
import { Svg, Circle, Path } from 'react-native-svg';

export function PaynetPaymentIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Circle cx={10} cy={10} r={9} fill="#23BF63" />
      <Path
        d="M6 10H13C13.83 10 14.5 9.33 14.5 8.5C14.5 7.67 13.83 7 13 7H6V13"
        stroke="#FFFFFF"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
