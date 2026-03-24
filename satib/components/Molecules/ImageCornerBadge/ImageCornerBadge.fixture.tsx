/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ImageCornerBadge } from './ImageCornerBadge';

export default {
  NewGreen: () => <ImageCornerBadge label='NEW' color='#6EC684' />,
  SaleRed: () => <ImageCornerBadge label='SALE' color='#E25555' />,
  TopBlue: () => <ImageCornerBadge label='TOP' color='#4BAEEA' />,
  LongLabel: () => <ImageCornerBadge label='Предзаказ' color='rgba(35, 35, 37, 0.75)' />,
  Short: () => <ImageCornerBadge label='−30%' color='#45484B' />,
};
