export type SignInSmsConfirmViewModel = {
  title: string;
  subtitle: string;
  hintMessage: string | null;
  submitLabel: string;
  submitDisabled: boolean;
  resendLabel: string;
  resendTimerLabel: string;
  resendDisabled: boolean;
  isResending: boolean;
  isSubmitting: boolean;
  errorMessage: string | null;
};

export type SignInSmsConfirmHandlers = {
  onChangeCode: (value: string) => void;
  onSubmit: () => void;
  onResend: () => void;
  onPressBack: () => void;
};

