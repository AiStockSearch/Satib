import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';

import { EditContactsView } from './EditContacts.screen';

export const EditContactsScreen = memo(function EditContactsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Контактные данные`);
  const nameLabel = i18n._(t`Имя`);
  const locationLabel = i18n._(t`Ваше местоположение`);
  const phoneLabel = i18n._(t`Ваш контактный номер`);
  const saveLabel = i18n._(t`Сохранить`);

  const [name, setName] = useState<string>('Виктор Андреев');
  const [location, setLocation] = useState<string>('Адижан');
  const phone = useMemo(() => '+998-71-120-55-00', []);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressLocation = useCallback(() => {
    // TODO: подключить реальный selector/список локаций.
    // MVP для верстки: оставляем значение без изменения.
    void location;
  }, [location]);

  const onPressSave = useCallback(() => {
    // TODO: подключить сохранение в backend/форму.
    void name;
    void location;
    void phone;
  }, [location, name, phone]);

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

