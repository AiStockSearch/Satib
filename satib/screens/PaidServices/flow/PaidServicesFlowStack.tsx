import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';

import { uiLogInfo } from '@/core/logger';
import { PaidServicesPackagesScreen } from '@/screens/PaidServicesPackages';
import { PaidServicesPromotionScreen } from '@/screens/PaidServicesPromotion';
import { PaidServicesPromotionAdSelectScreen } from '@/screens/PaidServicesPromotionAdSelect';
import { PaidServicesSuccessScreen } from '@/screens/PaidServicesSuccess';

import { PaidServicesFlowProvider } from './PaidServicesFlowContext';
import type { PaidServicesStackParamList } from './PaidServicesFlowParamList';
import { PAID_SERVICES_FLOW_ROUTER } from './PaidServicesFlowRouter';

const Stack = createNativeStackNavigator<PaidServicesStackParamList>();

export function PaidServicesFlowStack() {
  useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'paid_services_flow.open',
      screen: 'PaidServicesFlow',
      target: 'FlowStack',
    });
    return () => {
      uiLogInfo('ui.action', {
        actionId: 'paid_services_flow.close',
        screen: 'PaidServicesFlow',
        target: 'FlowStack',
      });
    };
  }, []);

  return (
    <PaidServicesFlowProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={PAID_SERVICES_FLOW_ROUTER.Packages}>
        <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.Packages} component={PaidServicesPackagesScreen} />
        <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.Promotion} component={PaidServicesPromotionScreen} />
        <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.PromotionAdSelect} component={PaidServicesPromotionAdSelectScreen} />
        <Stack.Screen name={PAID_SERVICES_FLOW_ROUTER.Success} component={PaidServicesSuccessScreen} />
      </Stack.Navigator>
    </PaidServicesFlowProvider>
  );
}
