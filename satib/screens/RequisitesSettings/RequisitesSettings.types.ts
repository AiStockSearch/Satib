export type RequisitesSettingsFieldKey =
  | 'companyName'
  | 'legalAddress'
  | 'index'
  | 'region'
  | 'egghul'
  | 'inn'
  | 'contactPerson'
  | 'phone'
  | 'email';

export type RequisitesSettingsChangeableFieldKey = Exclude<
  RequisitesSettingsFieldKey,
  'region' | 'phone'
>;

export type RequisitesSettingsSubmitResult = {
  attemptId: number;
  ok: boolean;
  firstInvalidField?: RequisitesSettingsFieldKey;
};

export type RequisitesSettingsFieldLabels = Record<RequisitesSettingsFieldKey, string>;

export type RequisitesSettingsFieldValues = Record<
  Exclude<RequisitesSettingsFieldKey, 'phone'>,
  string
>;

export type RequisitesSettingsFieldPlaceholders = Record<
  Exclude<RequisitesSettingsFieldKey, 'phone'>,
  string
>;

export type RequisitesSettingsFieldErrors = Partial<Record<RequisitesSettingsFieldKey, string>>;

export type RequisitesSettingsViewProps = {
  title: string;
  onPressBack: () => void;

  labels: RequisitesSettingsFieldLabels;
  values: RequisitesSettingsFieldValues;
  placeholders: RequisitesSettingsFieldPlaceholders;
  errors?: RequisitesSettingsFieldErrors;
  onChangeField: (field: RequisitesSettingsChangeableFieldKey, value: string) => void;
  onPressCityRegion: () => void;

  vatPayerLabel: string;
  vatPayerChecked: boolean;
  onToggleVatPayer: () => void;

  phoneCountryId: 'uz' | 'ru' | 'kz';
  phoneDigits: string;
  onChangePhoneDigits: (digits: string) => void;
  onPressPhoneCountry: () => void;
  phonePlaceholderOverride?: string;

  saveLabel: string;
  onPressSave: () => void;
  saveDisabled?: boolean;
  saveLoading?: boolean;
  submitResult?: RequisitesSettingsSubmitResult;
  /**
   * Вызывается при потере фокуса у поля — чтобы показать/обновить ошибку.
   */
  onBlurField?: (field: RequisitesSettingsFieldKey) => void;
};

