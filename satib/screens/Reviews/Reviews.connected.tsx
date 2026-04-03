import React, { memo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLingui } from '@lingui/react';

import type { AppStackParamList } from '@/navigation/types';

import { useReviewsHubFlow } from './hooks/useReviewsHubFlow';
import { ReviewsView } from './Reviews.screen';

export const ReviewsScreen = memo(function ReviewsScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const route = useRoute<RouteProp<AppStackParamList, 'Reviews'>>();
  const queryClient = useQueryClient();
  const viewProps = useReviewsHubFlow({ i18n, navigation, route, queryClient });
  return <ReviewsView {...viewProps} />;
});
