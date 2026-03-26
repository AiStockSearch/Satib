import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  buildLocationLine,
  buildProfileDisplayName,
  useUpdateMeMutation,
  useUserMeQuery,
} from '@/api/users';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { digitsOnly, getPhoneCountry } from '@/utils/phone';
import type { AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';

import { validateEditContacts } from './EditContacts.validation';
import type { EditContactsViewProps } from './EditContacts.types';

export function useEditContactsFlow(args: {
  i18n: I18n;
  navigation: any;
  screenBg: string;
}) {
  const { i18n, navigation, screenBg } = args;
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const updateMu = useUpdateMeMutation();
  const locationModal = useModalVisible();

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [phoneCountryId, setPhoneCountryId] = useState<string>('uz');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [lastSavedName, setLastSavedName] = useState('');
  const [lastSavedLocation, setLastSavedLocation] = useState('');
  const [savedVisible, setSavedVisible] = useState(false);
  const [saveErrorVisible, setSaveErrorVisible] = useState(false);
  const [phoneFlagVisible, setPhoneFlagVisible] = useState(false);
  const hydratedUserId = useRef<string | null>(null);
  const submitAttemptIdRef = useRef(0);
  const [submitAttemptId, setSubmitAttemptId] = useState(0);

  useEffect(() => {
    const me = meQuery.data;
    if (!me?.id) return;
    if (hydratedUserId.current === me.id) return;
    hydratedUserId.current = me.id;
    const nextName = buildProfileDisplayName(me) || me.name || '';
    const nextLocation = buildLocationLine(me);
    const basePhone = me.phone?.trim() ? me.phone : '+998';
    const candidates: Array<any> = ['uz', 'ru', 'kz'];
    const match = candidates.map((id) => getPhoneCountry(id)).find((c) => basePhone.startsWith(c.dialCode));
    const nextCountryId = (match?.id ?? 'uz') as string;
    const nextCountry = getPhoneCountry(nextCountryId as any);
    const rest = basePhone.startsWith(nextCountry.dialCode) ? basePhone.slice(nextCountry.dialCode.length) : basePhone;
    const nextDigits = digitsOnly(rest).slice(0, nextCountry.nationalNumberLength);

    setLastSavedName(nextName);
    setLastSavedLocation(nextLocation);
    setName(nextName);
    setLocation(nextLocation);
    setPhoneCountryId(nextCountryId);
    setPhoneDigits(nextDigits);
  }, [meQuery.data]);

  const phoneCountry = useMemo(() => getPhoneCountry(phoneCountryId as any), [phoneCountryId]);
  const phoneE164 = useMemo(() => `${phoneCountry.dialCode}${phoneDigits}`, [phoneCountry.dialCode, phoneDigits]);

  const trimmedName = name.trim();
  const trimmedLocation = location.trim();
  const v = useMemo(() => validateEditContacts({ name, location, phone: phoneE164 }), [name, location, phoneE164]);
  const isValid = v.ok;
  const isPhoneValid = phoneDigits.length === phoneCountry.nationalNumberLength;

  const requiredOneOfText = i18n._(t`Заполните имя или местоположение`);
  const nameStatus = useMemo(() => {
    if (v.ok) return trimmedName.length > 0 ? ('success' as const) : ('default' as const);
    if (submitAttemptId === 0) return 'default' as const;
    return v.errors.name ? ('error' as const) : ('default' as const);
  }, [submitAttemptId, trimmedName.length, v.errors.name, v.ok]);

  const locationStatus = useMemo(() => {
    if (v.ok) return trimmedLocation.length > 0 ? ('success' as const) : ('default' as const);
    if (submitAttemptId === 0) return 'default' as const;
    return v.errors.location ? ('error' as const) : ('default' as const);
  }, [submitAttemptId, trimmedLocation.length, v.errors.location, v.ok]);

  const nameErrorText = useMemo(
    () => (nameStatus === 'error' ? requiredOneOfText : undefined),
    [nameStatus, requiredOneOfText],
  );
  const locationErrorText = useMemo(
    () => (locationStatus === 'error' ? requiredOneOfText : undefined),
    [locationStatus, requiredOneOfText],
  );

  const namePlaceholder = useMemo(() => {
    if (trimmedName.length > 0) return '';
    const saved = (lastSavedName ?? '').trim();
    return saved.length > 0 ? saved : i18n._(t`Введите имя`);
  }, [i18n, lastSavedName, trimmedName.length]);

  const locationPlaceholder = useMemo(() => {
    if (trimmedLocation.length > 0) return '';
    const saved = (lastSavedLocation ?? '').trim();
    return saved.length > 0 ? saved : i18n._(t`Выберите местоположение`);
  }, [i18n, lastSavedLocation, trimmedLocation.length]);

  const saveDisabled = updateMu.isPending || !isSignedIn || !isValid || !isPhoneValid;

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressLocation = useCallback(() => {
    if (updateMu.isPending) return;
    locationModal.show();
  }, [locationModal, updateMu.isPending]);

  const onSelectLocation = useCallback((value: string) => {
    setLocation(value);
  }, []);

  const onChangePhoneDigits = useCallback(
    (value: string) => {
      const next = digitsOnly(value).slice(0, phoneCountry.nationalNumberLength);
      setPhoneDigits(next);
    },
    [phoneCountry.nationalNumberLength],
  );

  const onPressPhoneCountry = useCallback(() => {
    if (updateMu.isPending) return;
    setPhoneFlagVisible(true);
  }, [updateMu.isPending]);

  const onSelectPhoneCountry = useCallback((next: AuthCountryOption) => {
    const country = getPhoneCountry(next.id as any);
    setPhoneCountryId(next.id);
    setPhoneDigits((prev) => digitsOnly(prev).slice(0, country.nationalNumberLength));
    setPhoneFlagVisible(false);
  }, []);

  const onPressSave = useCallback(() => {
    if (updateMu.isPending || !isSignedIn) return;
    submitAttemptIdRef.current += 1;
    setSubmitAttemptId(submitAttemptIdRef.current);

    const vv = validateEditContacts({ name, location, phone: phoneE164 });
    if (!vv.ok || !isPhoneValid) return;

    setSaveErrorVisible(false);
    const cityVal = location.trim();
    const nameVal = name.trim();
    updateMu.mutate(
      {
        name: nameVal.length > 0 ? nameVal : undefined,
        city: cityVal.length > 0 ? cityVal : null,
        phone: phoneE164,
      },
      {
        onSuccess: () => {
          setLastSavedName(nameVal);
          setLastSavedLocation(cityVal);
          setSavedVisible(true);
          setName('');
          setLocation('');
          setSubmitAttemptId(0);
        },
        onError: () => {
          setSaveErrorVisible(true);
        },
      },
    );
  }, [isPhoneValid, isSignedIn, location, name, phoneE164, updateMu]);

  const viewProps: EditContactsViewProps = {
    screenBg,
    title: i18n._(t`Контактные данные`),
    onPressBack,
    nameLabel: i18n._(t`Имя`),
    nameValue: name,
    namePlaceholder,
    onChangeName: setName,
    nameStatus,
    nameErrorText,
    locationLabel: i18n._(t`Ваше местоположение`),
    locationValue: location,
    locationPlaceholder,
    onPressLocation,
    locationStatus,
    locationErrorText,
    phoneLabel: i18n._(t`Ваш контактный номер`),
    phoneCountryId,
    phoneDigits,
    onChangePhoneDigits,
    onPressPhoneCountry,
    phoneEditable: !updateMu.isPending,
    onPressSave,
    saveLabel: i18n._(t`Сохранить`),
    saveDisabled,
    saveLoading: updateMu.isPending,
  };

  return {
    viewProps,
    savingVisible: updateMu.isPending,
    savedVisible,
    setSavedVisible,
    saveErrorVisible,
    setSaveErrorVisible,
    phoneFlagVisible,
    setPhoneFlagVisible,
    onSelectPhoneCountry,
    locationModal,
    onSelectLocation,
    texts: {
      savingTitle: i18n._(t`Сохранение...`),
      savedTitle: i18n._(t`Контактные данные обновлены`),
      savedDescription: i18n._(t`Изменения сохранены и применены к вашему профилю`),
      doneLabel: i18n._(t`Готово`),
      saveErrorTitle: i18n._(t`Не удалось сохранить`),
      saveErrorDescription: i18n._(t`Проверьте интернет-соединение и попробуйте ещё раз`),
      retryLabel: i18n._(t`Повторить`),
      locationTitle: i18n._(t`Местоположение`),
      locationSearchPlaceholder: i18n._(t`Выберите или введите адрес в поиск`),
    },
    currentLocation: location,
    onRetrySave: onPressSave,
  };
}

