export type SignInPasswordViewModel = {
  title: string;
  subtitle: string;
  phoneLabel: string;
  phonePlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  submitLabel: string;
  switchToSmsLabel: string;
  isSubmitting: boolean;
  errorMessage: string | null;
};

export type SignInPasswordHandlers = {
  onChangePhone: (value: string) => void;
  onChangePassword: (value: string) => void;
  onSubmit: () => void;
  onPressSms: () => void;
};

