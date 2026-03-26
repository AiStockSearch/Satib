import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';
import axios from 'axios';
import { useCallback, useEffect, useMemo, useState } from 'react';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';
import { Keyboard, Share } from 'react-native';
import {
  isForbiddenError,
  isNotFoundError,
  formVmToUpsertRequisitesPayload,
  requisitesResponseToFormVm,
  type RequisitesFormVm,
  useUpsertRequisitesMutation,
  useUserMeQuery,
  useUserRequisitesQuery,
} from '@/api/users';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AppStackParamList } from '@/navigation/types';
import type { PhoneCountry } from '@/utils/phone';
import { digitsOnly, getPhoneCountry } from '@/utils/phone';

import type {
  RequisitesSettingsChangeableFieldKey,
  RequisitesSettingsFieldErrors,
  RequisitesSettingsFieldLabels,
  RequisitesSettingsFieldPlaceholders,
  RequisitesSettingsFieldValues,
  RequisitesSettingsViewProps,
} from './RequisitesSettings.types';
import {
  type RequisitesSettingsValidationErrorKey,
  validateRequisitesSettingsForm,
} from './RequisitesSettings.validation';
import { useRequisitesPhoneModel } from './requisitesPhoneModel';
import {
  applyLocationToForm,
  buildRequisitesPreviewText,
  buildRequisitesShareMessage,
  computeSaveDisabled,
} from './requisitesSettingsHelpers';
import {
  clearRequisitesSettingsDraft,
  loadRequisitesSettingsDraft,
  loadRequisitesSettingsLastSaved,
  saveRequisitesSettingsDraft,
  saveRequisitesSettingsLastSaved,
  flushRequisitesSettingsDraft,
} from './requisitesSettingsStorage';

function mapValidationErrorKey(i18n: I18n, key: RequisitesSettingsValidationErrorKey): string {
  switch (key) {
    case 'required_companyName':
      return i18n._(t`Укажите название компании`);
    case 'too_long_companyName':
      return i18n._(t`Слишком длинное название`);
    case 'required_legalAddress':
      return i18n._(t`Укажите юридический адрес`);
    case 'too_long_legalAddress':
      return i18n._(t`Слишком длинный адрес`);
    case 'required_index':
      return i18n._(t`Укажите индекс`);
    case 'invalid_index':
      return i18n._(t`Индекс должен содержать 6 цифр`);
    case 'required_region':
      return i18n._(t`Выберите местоположение`);
    case 'too_long_region':
      return i18n._(t`Слишком длинное местоположение`);
    case 'required_egghul':
      return i18n._(t`Укажите номер ЕГРЮЛ`);
    case 'invalid_egghul':
      return i18n._(t`Введите корректный номер (10–15 цифр)`);
    case 'required_inn':
      return i18n._(t`Укажите ИНН`);
    case 'invalid_inn':
      return i18n._(t`ИНН должен содержать 9–12 цифр`);
    case 'required_contactPerson':
      return i18n._(t`Укажите контактное лицо`);
    case 'too_long_contactPerson':
      return i18n._(t`Слишком длинное имя`);
    case 'required_phone':
      return i18n._(t`Укажите номер телефона`);
    case 'invalid_phone':
      return i18n._(t`Введите корректный номер телефона`);
    case 'required_email':
      return i18n._(t`Укажите email`);
    case 'invalid_email':
      return i18n._(t`Введите корректный email`);
  }
}

function emptyRequisitesForm(phone: string): RequisitesFormVm {
  return {
    companyName: '',
    legalAddress: '',
    index: '',
    region: '',
    egghul: '',
    vatPayerChecked: false,
    inn: '',
    contactPerson: '',
    phone,
    email: '',
  };
}

function splitLastSavedPhoneForPlaceholder(phone: string): { digits: string } {
  const normalized = String(phone ?? '').trim();
  const candidates: PhoneCountry['id'][] = ['uz', 'ru', 'kz'];
  const match = candidates
    .map((id) => getPhoneCountry(id))
    .find((c) => normalized.startsWith(c.dialCode));

  if (match) {
    const rest = normalized.slice(match.dialCode.length);
    return { digits: digitsOnly(rest).slice(0, match.nationalNumberLength) };
  }

  const fallback = getPhoneCountry('uz');
  return { digits: digitsOnly(normalized).slice(0, fallback.nationalNumberLength) };
}

function normalizeRequisitesFieldKey(raw: string): keyof RequisitesFormVm | undefined {
  const key = raw.trim().toLowerCase();
  const aliases: Record<string, keyof RequisitesFormVm> = {
    companyname: 'companyName',
    legaladdress: 'legalAddress',
    postalcode: 'index',
    index: 'index',
    region: 'region',
    ogrn: 'egghul',
    egghul: 'egghul',
    inn: 'inn',
    contactperson: 'contactPerson',
    phone: 'phone',
    email: 'email',
    vatpayer: 'vatPayerChecked',
  };
  return aliases[key];
}

function extractServerFieldErrors(error: unknown): Partial<Record<keyof RequisitesFormVm, string>> {
  if (!axios.isAxiosError(error)) return {};
  const status = error.response?.status;
  if (status !== 400 && status !== 422) return {};

  const data = error.response?.data as any;
  if (!data || typeof data !== 'object') return {};

  const result: Partial<Record<keyof RequisitesFormVm, string>> = {};
  const assign = (rawField: unknown, rawMessage: unknown) => {
    if (typeof rawField !== 'string') return;
    const field = normalizeRequisitesFieldKey(rawField);
    if (!field) return;
    if (typeof rawMessage !== 'string' || rawMessage.trim().length === 0) return;
    result[field] = rawMessage.trim();
  };

  if (Array.isArray(data.errors)) {
    for (const row of data.errors) {
      if (!row || typeof row !== 'object') continue;
      assign((row as any).field ?? (row as any).path ?? (row as any).property, (row as any).message ?? (row as any).msg);
    }
  } else if (data.errors && typeof data.errors === 'object') {
    for (const [rawField, rawValue] of Object.entries(data.errors as Record<string, unknown>)) {
      if (typeof rawValue === 'string') assign(rawField, rawValue);
      if (Array.isArray(rawValue) && typeof rawValue[0] === 'string') assign(rawField, rawValue[0]);
    }
  }

  return result;
}

function mapServerValidationMessage(i18n: I18n, rawMessage: string): string {
  const key = rawMessage.trim().toLowerCase();
  switch (key) {
    case 'company_name_required':
    case 'companyname_required':
      return i18n._(t`Укажите название компании`);
    case 'company_name_invalid':
    case 'companyname_invalid':
      return i18n._(t`Введите корректное название компании`);
    case 'legal_address_required':
    case 'legaladdress_required':
      return i18n._(t`Укажите юридический адрес`);
    case 'legal_address_invalid':
    case 'legaladdress_invalid':
      return i18n._(t`Введите корректный юридический адрес`);
    case 'postal_code_required':
    case 'postalcode_required':
    case 'index_required':
      return i18n._(t`Укажите индекс`);
    case 'postal_code_invalid':
    case 'postalcode_invalid':
    case 'index_invalid':
      return i18n._(t`Индекс должен содержать 6 цифр`);
    case 'region_required':
      return i18n._(t`Выберите местоположение`);
    case 'region_invalid':
      return i18n._(t`Введите корректное местоположение`);
    case 'ogrn_required':
    case 'egghul_required':
      return i18n._(t`Укажите номер ЕГРЮЛ`);
    case 'ogrn_invalid':
    case 'egghul_invalid':
      return i18n._(t`Введите корректный номер (10–15 цифр)`);
    case 'inn_required':
      return i18n._(t`Укажите ИНН`);
    case 'inn_invalid':
      return i18n._(t`ИНН должен содержать 9–12 цифр`);
    case 'contact_person_required':
    case 'contactperson_required':
      return i18n._(t`Укажите контактное лицо`);
    case 'contact_person_invalid':
    case 'contactperson_invalid':
      return i18n._(t`Введите корректное имя контактного лица`);
    case 'phone_required':
      return i18n._(t`Укажите номер телефона`);
    case 'phone_invalid':
      return i18n._(t`Введите корректный номер телефона`);
    case 'email_required':
      return i18n._(t`Укажите email`);
    case 'email_invalid':
      return i18n._(t`Введите корректный email`);
    default:
      return rawMessage;
  }
}

export function useRequisitesSettingsFlow(args: {
  i18n: I18n;
  navigation: NativeStackNavigationProp<AppStackParamList>;
}) {
  const { i18n, navigation } = args;

  const savedModal = useModalVisible();
  const forbiddenModal = useModalVisible();
  const saveErrorModal = useModalVisible();
  const locationModal = useModalVisible();

  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const rq = useUserRequisitesQuery({ enabled: isSignedIn });
  const upsertMutation = useUpsertRequisitesMutation();

  const basePhone = meQuery.data?.phone ?? '';

  const derivedForm = useMemo(() => {
    if (rq.data) return requisitesResponseToFormVm(rq.data);
    const draft = loadRequisitesSettingsDraft();
    if (draft) return draft;
    if (rq.isError && isNotFoundError(rq.error)) return emptyRequisitesForm(basePhone);
    return emptyRequisitesForm(basePhone);
  }, [basePhone, rq.data, rq.error, rq.isError]);

  const [form, setForm] = useState<RequisitesFormVm>(() => emptyRequisitesForm(''));
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof RequisitesFormVm, string>>>({});
  const [submitAttemptId, setSubmitAttemptId] = useState(0);
  const [submitFirstInvalidField, setSubmitFirstInvalidField] =
    useState<keyof RequisitesFormVm | undefined>(undefined);
  const [lastSaved, setLastSaved] = useState<RequisitesFormVm | null>(() => loadRequisitesSettingsLastSaved());
  const [isSaving, setIsSaving] = useState(false);
  const [saveErrorMessage, setSaveErrorMessage] = useState('');

  const phoneModel = useRequisitesPhoneModel({ defaultCountryId: 'uz', maxCountries: ['uz', 'ru', 'kz'] });
  const [phoneFlagModalVisible, setPhoneFlagModalVisible] = useState(false);

  useEffect(() => {
    setForm(derivedForm);
    phoneModel.setFromE164Like(derivedForm.phone || basePhone);
  }, [basePhone, derivedForm]);

  useEffect(() => {
    if (!rq.data) return;
    const savedFromApi = requisitesResponseToFormVm(rq.data);
    setLastSaved(savedFromApi);
    saveRequisitesSettingsLastSaved(savedFromApi);
  }, [rq.data]);

  useEffect(() => {
    return () => {
      flushRequisitesSettingsDraft();
    };
  }, []);

  useEffect(() => {
    if (!forbiddenModal.visible && rq.isFetched && rq.isError && isForbiddenError(rq.error)) {
      forbiddenModal.show();
    }
  }, [forbiddenModal.show, forbiddenModal.visible, rq.error, rq.isError, rq.isFetched]);

  const loadForbidden = rq.isError && isForbiddenError(rq.error);

  const clearFieldError = useCallback((key: keyof RequisitesFormVm) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const updateForm = useCallback((recipe: (prev: RequisitesFormVm) => RequisitesFormVm) => {
    setForm((prev) => {
      const next = recipe(prev);
      saveRequisitesSettingsDraft(next);
      return next;
    });
  }, []);

  const onBlurField = useCallback(
    (key: keyof RequisitesFormVm) => {
      flushRequisitesSettingsDraft();
      const v = validateRequisitesSettingsForm(form);
      const errKey = v.errors[key];
      if (errKey) {
        setFieldErrors((prev) => ({ ...prev, [key]: mapValidationErrorKey(i18n, errKey) }));
        return;
      }
      clearFieldError(key);
    },
    [clearFieldError, form, i18n],
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Home', { screen: 'Home' });
  }, [navigation]);

  const onPressCityRegion = useCallback(() => {
    if (loadForbidden) return;
    Keyboard.dismiss();
    locationModal.show();
  }, [loadForbidden, locationModal]);

  const onSelectLocation = useCallback(
    (value: string) => {
      updateForm((s) => applyLocationToForm(s, value));
      clearFieldError('region');
    },
    [clearFieldError, updateForm],
  );

  const onPressPhoneCountry = useCallback(() => {
    Keyboard.dismiss();
    setPhoneFlagModalVisible(true);
  }, []);

  const onClosePhoneCountry = useCallback(() => {
    setPhoneFlagModalVisible(false);
  }, []);

  const onSelectPhoneCountry = useCallback(
    (next: AuthCountryOption) => {
      phoneModel.setCountry(next.id as PhoneCountry['id']);
      updateForm((s) => ({ ...s, phone: `${next.dialCode}` }));
      clearFieldError('phone');
      setPhoneFlagModalVisible(false);
    },
    [clearFieldError, phoneModel, updateForm],
  );

  const onChangePhoneDigits = useCallback(
    (value: string) => {
      const next = digitsOnly(value).slice(0, phoneModel.country.nationalNumberLength);
      phoneModel.setDigits(next);
      updateForm((s) => ({ ...s, phone: `${phoneModel.country.dialCode}${next}` }));
      clearFieldError('phone');
    },
    [clearFieldError, phoneModel, updateForm],
  );

  const onPressSave = useCallback(() => {
    if (loadForbidden) return;
    if (isSaving) return;
    const v = validateRequisitesSettingsForm(form);
    if (!v.ok) {
      const mapped: Partial<Record<keyof RequisitesFormVm, string>> = {};
      for (const k of Object.keys(v.errors) as (keyof RequisitesFormVm)[]) {
        const errKey = v.errors[k];
        if (errKey) mapped[k] = mapValidationErrorKey(i18n, errKey);
      }
      setFieldErrors(mapped);
      const ordered: (keyof RequisitesFormVm)[] = [
        'companyName',
        'legalAddress',
        'index',
        'region',
        'egghul',
        'inn',
        'contactPerson',
        'phone',
        'email',
      ];
      const firstInvalid = ordered.find((k) => Boolean(v.errors[k]));
      setSubmitFirstInvalidField(firstInvalid);
      setSubmitAttemptId((x) => x + 1);
      return;
    }
    setSubmitFirstInvalidField(undefined);
    setSubmitAttemptId((x) => x + 1);
    setIsSaving(true);
    const payload = formVmToUpsertRequisitesPayload(form);
    upsertMutation
      .mutateAsync(payload)
      .then((savedRow) => {
        const savedVm = requisitesResponseToFormVm(savedRow);
        saveRequisitesSettingsLastSaved(savedVm);
        setLastSaved(savedVm);
        clearRequisitesSettingsDraft();
        savedModal.show();
      })
      .catch((err) => {
        if (isForbiddenError(err)) {
          forbiddenModal.show();
          return;
        }
        const serverFieldErrors = extractServerFieldErrors(err);
        const serverErrorKeys = Object.keys(serverFieldErrors) as (keyof RequisitesFormVm)[];
        if (serverErrorKeys.length > 0) {
          const localizedFieldErrors: Partial<Record<keyof RequisitesFormVm, string>> = {};
          for (const k of serverErrorKeys) {
            const value = serverFieldErrors[k];
            if (!value) continue;
            localizedFieldErrors[k] = mapServerValidationMessage(i18n, value);
          }
          setFieldErrors((prev) => ({ ...prev, ...localizedFieldErrors }));
          const ordered: (keyof RequisitesFormVm)[] = [
            'companyName',
            'legalAddress',
            'index',
            'region',
            'egghul',
            'inn',
            'contactPerson',
            'phone',
            'email',
          ];
          const firstInvalid = ordered.find((k) => Boolean(localizedFieldErrors[k]));
          setSubmitFirstInvalidField(firstInvalid);
          setSubmitAttemptId((x) => x + 1);
          return;
        }
        const fallback = i18n._(t`Не удалось сохранить реквизиты. Попробуйте снова.`);
        if (axios.isAxiosError(err)) {
          const apiMessage =
            typeof err.response?.data === 'object' &&
            err.response?.data &&
            'message' in err.response.data &&
            typeof (err.response.data as any).message === 'string'
              ? (err.response.data as any).message.trim()
              : '';
          setSaveErrorMessage(apiMessage.length > 0 ? apiMessage : fallback);
        } else {
          setSaveErrorMessage(fallback);
        }
        saveErrorModal.show();
      })
      .finally(() => {
        setIsSaving(false);
      });
  }, [forbiddenModal, form, i18n, isSaving, loadForbidden, saveErrorModal, savedModal, upsertMutation]);

  const canSubmit = useMemo(() => {
    if (loadForbidden) return false;
    return validateRequisitesSettingsForm(form).ok;
  }, [form, loadForbidden]);

  const resetFormAfterSaved = useCallback(() => {
    savedModal.hide();
    // Очищаем форму, чтобы значения ушли в placeholders из lastSaved.
    setFieldErrors({});
    setSubmitAttemptId(0);
    setSubmitFirstInvalidField(undefined);
    clearRequisitesSettingsDraft();
    setForm(emptyRequisitesForm(''));
    phoneModel.setFromE164Like(lastSaved?.phone ?? '');
    setPhoneFlagModalVisible(false);
  }, [lastSaved?.phone, phoneModel, savedModal]);

  const requisitesPreviewText = useMemo(() => {
    return buildRequisitesPreviewText(lastSaved);
  }, [lastSaved]);

  const shareRequisites = useCallback(async () => {
    const message = buildRequisitesShareMessage(lastSaved);
    if (!message) return;
    try {
      await Share.share({ message });
    } catch {
      // no-op: share sheet dismissed or unavailable
    }
  }, [lastSaved]);

  const viewProps = useMemo((): RequisitesSettingsViewProps => {
    const placeholderOrSaved = (fallback: string, saved?: string) => {
      const s = typeof saved === 'string' ? saved.trim() : '';
      return s.length > 0 ? s : fallback;
    };

    const lastSavedPhone = lastSaved?.phone ?? '';
    const lastSavedPhoneParts = splitLastSavedPhoneForPlaceholder(lastSavedPhone);
    const phonePlaceholderOverride =
      phoneModel.digits.trim().length === 0 && lastSavedPhoneParts.digits.trim().length > 0
        ? lastSavedPhoneParts.digits
        : undefined;

    const labels: RequisitesSettingsFieldLabels = {
      companyName: i18n._(t`Юридическое название компании`),
      legalAddress: i18n._(t`Юридический адрес`),
      index: i18n._(t`Индекс`),
      region: i18n._(t`Город, область`),
      egghul: i18n._(t`Егрул`),
      inn: i18n._(t`ИНН`),
      contactPerson: i18n._(t`Контактное лицо`),
      phone: i18n._(t`Номер телефона`),
      email: i18n._(t`Email-адрес`),
    };

    const values: RequisitesSettingsFieldValues = {
      companyName: form.companyName,
      legalAddress: form.legalAddress,
      index: form.index,
      region: form.region,
      egghul: form.egghul,
      inn: form.inn,
      contactPerson: form.contactPerson,
      email: form.email,
    };

    const placeholders: RequisitesSettingsFieldPlaceholders = {
      companyName: placeholderOrSaved(
        i18n._(t`Введите название компании`),
        form.companyName.trim() ? undefined : lastSaved?.companyName,
      ),
      legalAddress: placeholderOrSaved(
        i18n._(t`Адрес компании`),
        form.legalAddress.trim() ? undefined : lastSaved?.legalAddress,
      ),
      index: placeholderOrSaved(
        i18n._(t`Введите индекс компании`),
        form.index.trim() ? undefined : lastSaved?.index,
      ),
      region: placeholderOrSaved(
        i18n._(t`Местоположение компании`),
        form.region.trim() ? undefined : lastSaved?.region,
      ),
      egghul: placeholderOrSaved(
        i18n._(t`Введите ЕГРЮЛ компании`),
        form.egghul.trim() ? undefined : lastSaved?.egghul,
      ),
      inn: placeholderOrSaved(
        i18n._(t`Введите идентификационный код`),
        form.inn.trim() ? undefined : lastSaved?.inn,
      ),
      contactPerson: placeholderOrSaved(
        i18n._(t`Введите ФИО контактного лица`),
        form.contactPerson.trim() ? undefined : lastSaved?.contactPerson,
      ),
      email: placeholderOrSaved(i18n._(t`Введите email`), form.email.trim() ? undefined : lastSaved?.email),
    };

    const errors: RequisitesSettingsFieldErrors = {
      companyName: fieldErrors.companyName,
      legalAddress: fieldErrors.legalAddress,
      index: fieldErrors.index,
      region: fieldErrors.region,
      egghul: fieldErrors.egghul,
      inn: fieldErrors.inn,
      contactPerson: fieldErrors.contactPerson,
      phone: fieldErrors.phone,
      email: fieldErrors.email,
    };

    const onChangeField = (field: RequisitesSettingsChangeableFieldKey, value: string) => {
      updateForm((s) => ({ ...s, [field]: value }));
      clearFieldError(field);
    };

    return {
      title: i18n._(t`Реквизиты`),
      onPressBack,
      labels,
      values,
      placeholders,
      errors,
      onChangeField,
      onPressCityRegion,
      vatPayerLabel: i18n._(t`Плательщик НДС`),
      vatPayerChecked: form.vatPayerChecked,
      onToggleVatPayer: () => updateForm((s) => ({ ...s, vatPayerChecked: !s.vatPayerChecked })),
      phoneCountryId: phoneModel.countryId,
      phoneDigits: phoneModel.digits,
      onChangePhoneDigits,
      onPressPhoneCountry,
      phonePlaceholderOverride,
      saveLabel: i18n._(t`Сохранить`),
      onPressSave,
      saveDisabled: computeSaveDisabled({ canSubmit, isSaving }),
      saveLoading: isSaving,
      submitResult: {
        attemptId: submitAttemptId,
        ok: canSubmit,
        firstInvalidField: submitFirstInvalidField as any,
      },
      onBlurField,
    };
  }, [
    canSubmit,
    clearFieldError,
    fieldErrors,
    form,
    i18n,
    lastSaved,
    loadForbidden,
    onBlurField,
    onChangePhoneDigits,
    onPressBack,
    onPressCityRegion,
    onPressPhoneCountry,
    onPressSave,
    phoneModel,
    isSaving,
    updateForm,
    submitAttemptId,
    submitFirstInvalidField,
  ]);

  return {
    viewProps,
    modals: {
      saved: { ...savedModal, hide: resetFormAfterSaved },
      forbidden: forbiddenModal,
      saveError: {
        ...saveErrorModal,
        hide: () => {
          setSaveErrorMessage('');
          saveErrorModal.hide();
        },
      },
      location: locationModal,
      phoneFlag: {
        visible: phoneFlagModalVisible,
        onClose: onClosePhoneCountry,
        onSelect: onSelectPhoneCountry,
      },
    },
    form,
    handlers: {
      onSelectLocation,
      shareRequisites,
      requisitesPreviewText,
      saveErrorMessage,
    },
  };
}

