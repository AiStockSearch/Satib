/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AvatarUpload } from './AvatarUpload';

export default {
  Default: () => (
    <AvatarUpload
      testID='cosmos-avatar-upload'
      initialUri={null}
      onUriChange={() => undefined}
    />
  ),
};
