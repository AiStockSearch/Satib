import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  buildLocationLine,
  buildProfileDisplayName,
  useUpdateMeMutation,
  useUserMeQuery,
} from '@/api/users';
import type { AppStackParamList } from '@/navigation/types';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { digitsOnly, getPhoneCountry } from '@/utils/phone';
import type { AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';
import { navigateToHomeFeed } from '@/navigation/navigate/navigateToHomeFeed';

import { validateEditContacts } from './EditContacts.validation';
import type { EditContactsViewProps } from './EditContacts.types';
import type { EditContactsCopy } from './hooks/useEditContactsCustomText';

export type UseEditContactsFlowResult = ReturnType<typeof useEditContactsFlow>;

export function useEditContactsFlow(args: {
  copy: EditContactsCopy;
  navigation: NativeStackNavigationProp<AppStackParamList>;
  screenBg: string;
}) {
  const { copy, navigation, screenBg } = args;
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const updateMu = useUpdateMeMutation();
  const locationModal = useModalVisible();

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [phoneCountryId, setPhoneCountryId] = useState<AuthCountryOption['id']>('uz');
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
    const candidates: Array<AuthCountryOption['id']> = ['uz', 'ru', 'kz'];
    const match = candidates.map((id) => getPhoneCountry(id)).find((c) => basePhone.startsWith(c.dialCode));
    const nextCountryId = (match?.id ?? 'uz') as AuthCountryOption['id'];
    const nextCountry = getPhoneCountry(nextCountryId);
    const rest = basePhone.startsWith(nextCountry.dialCode) ? basePhone.slice(nextCountry.dialCode.length) : basePhone;
    const nextDigits = digitsOnly(rest).slice(0, nextCountry.nationalNumberLength);

    setLastSavedName(nextName);
    setLastSavedLocation(nextLocation);
    setName(nextName);
    setLocation(nextLocation);
    setPhoneCountryId(nextCountryId);
    setPhoneDigits(nextDigits);
  }, [meQuery.data]);

  const phoneCountry = useMemo(() => getPhoneCountry(phoneCountryId), [phoneCountryId]);
  const phoneE164 = useMemo(() => `${phoneCountry.dialCode}${phoneDigits}`, [phoneCountry.dialCode, phoneDigits]);

  const trimmedName = name.trim();
  const trimmedLocation = location.trim();
  const v = useMemo(() => validateEditContacts({ name, location }), [name, location]);
  const isValid = v.ok;
  const isPhoneValid = phoneDigits.length === phoneCountry.nationalNumberLength;

  const requiredOneOfText = copy.requiredOneOf;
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
    return saved.length > 0 ? saved : copy.namePlaceholder;
  }, [copy.namePlaceholder, lastSavedName, trimmedName.length]);

  const locationPlaceholder = useMemo(() => {
    if (trimmedLocation.length > 0) return '';
    const saved = (lastSavedLocation ?? '').trim();
    return saved.length > 0 ? saved : copy.locationPlaceholder;
  }, [copy.locationPlaceholder, lastSavedLocation, trimmedLocation.length]);

  const saveDisabled = updateMu.isPending || !isSignedIn || !isValid || !isPhoneValid;

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigateToHomeFeed(navigation.navigate);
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
    const country = getPhoneCountry(next.id);
    setPhoneCountryId(next.id);
    setPhoneDigits((prev) => digitsOnly(prev).slice(0, country.nationalNumberLength));
    setPhoneFlagVisible(false);
  }, []);

  const onCloseSaved = useCallback(() => {
    setSavedVisible(false);
    setName('');
    setLocation('');
    setSubmitAttemptId(0);
  }, []);

  const onPressSave = useCallback(() => {
    if (updateMu.isPending || !isSignedIn) return;
    submitAttemptIdRef.current += 1;
    setSubmitAttemptId(submitAttemptIdRef.current);

    const vv = validateEditContacts({ name, location });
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
        },
        onError: () => {
          setSaveErrorVisible(true);
        },
      },
    );
  }, [isPhoneValid, isSignedIn, location, name, phoneE164, updateMu]);

  const viewProps: EditContactsViewProps = {
    screenBg,
    title: copy.title,
    onPressBack,
    nameLabel: copy.nameLabel,
    nameValue: name,
    namePlaceholder,
    onChangeName: setName,
    nameStatus,
    nameErrorText,
    locationLabel: copy.locationLabel,
    locationValue: location,
    locationPlaceholder,
    onPressLocation,
    locationStatus,
    locationErrorText,
    phoneLabel: copy.phoneLabel,
    phoneCountry,
    phoneDigits,
    onChangePhoneDigits,
    onPressPhoneCountry,
    phoneEditable: !updateMu.isPending,
    onPressSave,
    saveLabel: copy.saveLabel,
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
    texts: copy.modals,
    currentLocation: location,
    onRetrySave: onPressSave,
    onCloseSaved,
  };
}

