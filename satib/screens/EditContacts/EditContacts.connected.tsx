import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import {
  buildLocationLine,
  buildProfileDisplayName,
  useUpdateMeMutation,
  useUserMeQuery,
} from '@/api/users';
import { useColorScheme } from '@/components/useColorScheme';
import { useAuth } from '@/navigation/auth/AuthContext';

import { EditContactsView } from './EditContacts.screen';

export const EditContactsScreen = memo(function EditContactsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const updateMu = useUpdateMeMutation();

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const hydratedUserId = useRef<string | null>(null);

  useEffect(() => {
    const me = meQuery.data;
    if (!me?.id) return;
    if (hydratedUserId.current === me.id) return;
    hydratedUserId.current = me.id;
    setName(buildProfileDisplayName(me) || me.name || '');
    setLocation(buildLocationLine(me));
  }, [meQuery.data]);

  const phone = meQuery.data?.phone?.trim() ? meQuery.data.phone : '+998';

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Контактные данные`);
  const nameLabel = i18n._(t`Имя`);
  const locationLabel = i18n._(t`Ваше местоположение`);
  const phoneLabel = i18n._(t`Ваш контактный номер`);
  const saveLabel = i18n._(t`Сохранить`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressLocation = useCallback(() => {
    void location;
  }, [location]);

  const onPressSave = useCallback(() => {
    if (updateMu.isPending || !isSignedIn) return;
    const cityVal = location.trim();
    updateMu.mutate({
      name: name.trim() || undefined,
      city: cityVal.length > 0 ? cityVal : null,
    });
  }, [isSignedIn, location, name, updateMu]);

  return (
    <EditContactsView
      screenBg={screenBg}
      title={title}
      nameLabel={nameLabel}
      nameValue={name}
      onChangeName={setName}
      locationLabel={locationLabel}
      locationValue={location}
      onPressLocation={onPressLocation}
      phoneLabel={phoneLabel}
      phoneValue={phone}
      onPressSave={onPressSave}
      saveLabel={saveLabel}
      onPressBack={onPressBack}
    />
  );
});
