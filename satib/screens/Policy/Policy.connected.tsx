/* eslint-disable lingui/no-unlocalized-strings */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';

import type { AppStackParamList } from '@/navigation/types';

import { POLICY_OFFER_VM, POLICY_PRIVACY_VM, POLICY_TERMS_VM } from './policyViewModels';
import { PolicyView } from './Policy.screen';
import type { PolicyHandlers, PolicyViewModel } from './Policy.types';

type Props = NativeStackScreenProps<AppStackParamList, 'Policy'>;

export function PolicyScreen({ navigation, route }: Props) {
  const onPressBack = useCallback<PolicyHandlers['onPressBack']>(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const vm = useMemo<PolicyViewModel>(() => {
    const variant = route.params?.variant ?? 'privacy';
    if (variant === 'terms') return POLICY_TERMS_VM;
    if (variant === 'offer') return POLICY_OFFER_VM;
    return POLICY_PRIVACY_VM;
  }, [route.params?.variant]);

  return <PolicyView vm={vm} onPressBack={onPressBack} />;
}

