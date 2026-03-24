/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { RoundedThumbnail } from './RoundedThumbnail';

const source = require('@/assets/images/downloadImage.png');

export default {
  Default: () => (
    <RoundedThumbnail
      source={source}
      width={88}
      height={88}
      borderRadius={12}
      testID='cosmos-rounded-thumbnail'
    />
  ),
};
