/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ImageCornerBadge } from './ImageCornerBadge';

export default {
  NewGreen: () => <ImageCornerBadge label='NEW' color='rgb(110,198,132)' />,
  SaleRed: () => <ImageCornerBadge label='SALE' color='rgb(226,85,85)' />,
  TopBlue: () => <ImageCornerBadge label='TOP' color='rgb(75,174,234)' />,
  LongLabel: () => <ImageCornerBadge label='Предзаказ' color='hsla(240, 3%, 11%, 0.75)' />,
  Short: () => <ImageCornerBadge label='−30%' color='rgb(69,72,75)' />,
};
