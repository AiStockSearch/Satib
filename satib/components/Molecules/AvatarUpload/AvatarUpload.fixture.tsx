/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { AvatarUpload } from './AvatarUpload';

export default {
  Size64: () => (
    <AvatarUpload testID='cosmos-avatar-64' initialUri={null} onUriChange={() => undefined} size={64} />
  ),
  Size48: () => (
    <AvatarUpload testID='cosmos-avatar-48' initialUri={null} onUriChange={() => undefined} size={48} />
  ),
  Size80: () => (
    <AvatarUpload testID='cosmos-avatar-80' initialUri={null} onUriChange={() => undefined} size={80} />
  ),
  Size96: () => (
    <AvatarUpload testID='cosmos-avatar-96' initialUri={null} onUriChange={() => undefined} size={96} />
  ),
  Size112: () => (
    <AvatarUpload testID='cosmos-avatar-112' initialUri={null} onUriChange={() => undefined} size={112} />
  ),
};
