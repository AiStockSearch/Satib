import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useUpdateMeMutation, useUserMeQuery } from '@/api/users';
import type { AppStackParamList } from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useAuth } from '@/navigation/auth/AuthContext';

import type { EditEmailViewProps } from './EditEmail.types';
import { validateEditEmail } from './EditEmail.validation';
import type { EditEmailCopy } from './useEditEmailCustomText';

type EditEmailNavigation = Pick<
  NativeStackNavigationProp<AppStackParamList>,
  'canGoBack' | 'goBack' | 'navigate'
>;

export type UseEditEmailFlowResult = {
  viewProps: EditEmailViewProps;
  email: string;
  savedModal: ReturnType<typeof useModalVisible>;
  savingVisible: boolean;
  saveErrorVisible: boolean;
  setSaveErrorVisible: (visible: boolean) => void;
  onRetrySave: () => void;
  texts: {
    savingTitle: string;
    saveErrorTitle: string;
    saveErrorDescription: string;
    retryLabel: string;
    confirmTitle: string;
    confirmPrefix: string;
    confirmSuffix: string;
    doneLabel: string;
  };
};

export function useEditEmailFlow(args: {
  navigation: EditEmailNavigation;
  copy: EditEmailCopy;
}): UseEditEmailFlowResult {
  const { navigation, copy } = args;
  const savedModal = useModalVisible();
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const updateMu = useUpdateMeMutation();

  const [email, setEmail] = useState('');
  const [lastSavedEmail, setLastSavedEmail] = useState<string>('');
  const [saveErrorVisible, setSaveErrorVisible] = useState(false);
  const hydratedUserId = useRef<string | null>(null);

  useEffect(() => {
    const me = meQuery.data;
    if (!me?.id) return;
    if (hydratedUserId.current === me.id) return;
    hydratedUserId.current = me.id;
    const e = me.email ?? '';
    setLastSavedEmail(e);
    setEmail(e);
  }, [meQuery.data]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation]);

  const trimmedEmail = email.trim();
  const v = useMemo(() => validateEditEmail({ email }), [email]);
  const isValid = v.ok;
  const saveDisabled = updateMu.isPending || !isSignedIn || !isValid;
  const emailEditable = !updateMu.isPending;

  const emailPlaceholder = useMemo(() => {
    const saved = (lastSavedEmail ?? '').trim();
    if (trimmedEmail.length > 0) return '';
    return saved.length > 0 ? saved : copy.emailPlaceholderEmpty;
  }, [copy.emailPlaceholderEmpty, lastSavedEmail, trimmedEmail.length]);

  const emailStatus = useMemo(() => {
    if (trimmedEmail.length === 0) return 'default' as const;
    return isValid ? ('success' as const) : ('error' as const);
  }, [isValid, trimmedEmail.length]);

  const emailErrorText = useMemo(
    () => (emailStatus === 'error' ? copy.invalidEmailError : undefined),
    [copy.invalidEmailError, emailStatus],
  );

  const onPressSave = useCallback(() => {
    if (updateMu.isPending || !isSignedIn || !isValid) return;
    const next = trimmedEmail;
    setSaveErrorVisible(false);
    updateMu.mutate(
      { email: next.length > 0 ? next : null },
      {
        onSuccess: () => {
          setLastSavedEmail(next);
          savedModal.show();
        },
        onError: () => {
          setSaveErrorVisible(true);
        },
      },
    );
  }, [isSignedIn, isValid, savedModal, trimmedEmail, updateMu]);

  const viewProps: EditEmailViewProps = {
    title: copy.title,
    onPressBack,
    emailLabel: copy.emailLabel,
    emailValue: email,
    emailPlaceholder,
    onChangeEmail: setEmail,
    emailEditable,
    emailStatus,
    emailErrorText,
    onPressSave,
    saveLabel: copy.saveLabel,
    saveDisabled,
    saveLoading: updateMu.isPending,
  };

  return {
    viewProps,
    email,
    savedModal,
    savingVisible: updateMu.isPending,
    saveErrorVisible,
    setSaveErrorVisible,
    onRetrySave: onPressSave,
    texts: {
      savingTitle: copy.savingTitle,
      saveErrorTitle: copy.saveErrorTitle,
      saveErrorDescription: copy.saveErrorDescription,
      retryLabel: copy.retryLabel,
      confirmTitle: copy.confirmTitle,
      confirmPrefix: copy.confirmPrefix,
      confirmSuffix: copy.confirmSuffix,
      doneLabel: copy.doneLabel,
    },
  };
}

