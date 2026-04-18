import { APP_ROUTER } from '@/constants/ROUTER';
import { useTheme } from '@shopify/restyle';
import { useMemo } from 'react';
import type { AppRestyleTheme } from '@/theme';
import { SafeChatsScreen, SafeChatDialogScreen, SafeHelpScreen, SafeFaqScreen } from '../addons/SafeDetailsScreen';
import { ChatStack, options } from '../addons/stackCteate';

export const ChatRouteStack = () => {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      contentStyle: { backgroundColor: colors.backgroundRegular },
    }),
    [colors.backgroundRegular]
  );
  return (
    <ChatStack.Navigator screenOptions={screenOptions}>
      <ChatStack.Screen name={APP_ROUTER.Chats} component={SafeChatsScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.ChatDialog} component={SafeChatDialogScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.Help} component={SafeHelpScreen} options={options} />
      <ChatStack.Screen name={APP_ROUTER.Faq} component={SafeFaqScreen} options={options} />
    </ChatStack.Navigator>
  );
};
