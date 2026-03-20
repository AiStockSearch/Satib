/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ProfileSummary } from './ProfileSummary';

export default {
  Default: () => <ProfileSummary name='Виктор Андреев' rating={4.9} reviewsCount={75} />,
  ZeroReviews: () => <ProfileSummary name='Новый пользователь' rating={0} reviewsCount={0} />,
  RoundedRating: () => <ProfileSummary name='Тестовый профиль' rating={4.95} reviewsCount={12} />,
};

