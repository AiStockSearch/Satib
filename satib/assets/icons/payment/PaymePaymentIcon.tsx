import React from 'react';
import { Svg, Circle, Path } from 'react-native-svg';

export function PaymePaymentIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Circle cx={10} cy={10} r={9} fill="#2DBAD3" />
      <Path
        d="M6 7.5H11.2C12.25 7.5 13.1 8.35 13.1 9.4C13.1 10.45 12.25 11.3 11.2 11.3H6V7.5Z"
        fill="#FFFFFF"
      />
      <Path d="M10.1 11.3H14V13H10.1V11.3Z" fill="#FFFFFF" />
    </Svg>
  );
}
