import { authUiLog } from '@/core/logger';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { useOtpListener } from '@avasapp/react-native-otp-autofill';

type Props = {
  onOtpCode: (code: string) => void;
};

export function SignInSmsConfirmOtpAutofillBridge({ onOtpCode }: Props) {
  const otpListener = useOtpListener({
    onOtpReceived: (otp) => {
      if (typeof otp !== 'string') return;
      const normalized = otp.replace(/\D/g, '').slice(0, 4);
      if (normalized.length === 0) return;
      authUiLog('smsConfirm.otp.received', { len: normalized.length });
      onOtpCode(normalized);
    },
  });

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    let isMounted = true;
    const start = async () => {
      try {
        await otpListener.startListener();
      } catch {
        if (isMounted) authUiLog('smsConfirm.otp.listener.start.error');
      }
    };

    void start();

    return () => {
      isMounted = false;
      try {
        otpListener.stopListener();
      } catch {
        authUiLog('smsConfirm.otp.listener.stop.error');
      }
    };
  }, [otpListener]);

  return null;
}
