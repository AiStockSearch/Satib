import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';
import { useColorScheme } from '@/components/useColorScheme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { RequisitesSettingsView } from './RequisitesSettings.screen';

export const RequisitesSettingsScreen = memo(function RequisitesSettingsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const title = i18n._(t`Реквизиты`);
  const companyNameLabel = i18n._(t`Юридическое название компании`);
  const companyNamePlaceholder = i18n._(t`Введите название компании`);

  const legalAddressLabel = i18n._(t`Юридический адрес`);
  const legalAddressPlaceholder = i18n._(t`Адрес компании`);

  const indexLabel = i18n._(t`Индекс`);
  const indexPlaceholder = i18n._(t`Введите индекс компании`);

  const cityRegionLabel = i18n._(t`Город, область`);
  const cityRegionValue = i18n._(t`Местоположение компании`);
  const cityRegionPlaceholder = cityRegionValue;

  const egghulLabel = i18n._(t`Егрул`);
  const egghulPlaceholder = i18n._(t`Введите ЕГРЮЛ компании`);

  const vatPayerLabel = i18n._(t`Плательщик НДС`);
  const innLabel = i18n._(t`ИНН`);
  const innPlaceholder = i18n._(t`Введите идентификационный код`);

  const contactPersonLabel = i18n._(t`Контактное лицо`);
  const contactPersonPlaceholder = i18n._(t`Введите ФИО контактного лица`);

  const phoneLabel = i18n._(t`Номер телефона`);
  const phoneValue = i18n._(t`+998 (XX) XXX-XX-XX`);

  const emailLabel = i18n._(t`Email-адрес`);
  const emailPlaceholder = i18n._(t`Введите email`);

  const saveLabel = i18n._(t`Сохранить`);

  const [companyName, setCompanyName] = useState<string>('');
  const [legalAddress, setLegalAddress] = useState<string>('');
  const [index, setIndex] = useState<string>('');
  const [egghul, setEgghul] = useState<string>('');
  const [vatPayerChecked, setVatPayerChecked] = useState<boolean>(false);
  const [inn, setInn] = useState<string>('');
  const [contactPerson, setContactPerson] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  const onChangeCompanyName = useCallback((value: string) => setCompanyName(value), []);
  const onChangeLegalAddress = useCallback((value: string) => setLegalAddress(value), []);
  const onChangeIndex = useCallback((value: string) => setIndex(value), []);
  const onChangeEgghul = useCallback((value: string) => setEgghul(value), []);
  const onToggleVatPayer = useCallback(() => setVatPayerChecked((x) => !x), []);
  const onChangeInn = useCallback((value: string) => setInn(value), []);
  const onChangeContactPerson = useCallback((value: string) => setContactPerson(value), []);
  const onChangeEmail = useCallback((value: string) => setEmail(value), []);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressCityRegion = useCallback(() => {
    // TODO: подключить actual picker/select.
  }, []);

  const onPressSave = useCallback(() => {
    show();
  }, [show, companyName, legalAddress, index, egghul, vatPayerChecked, inn, contactPerson, email]);

  const cityRegionFinalValue = useMemo(() => cityRegionValue, [cityRegionValue]);

  return (
    <>
      <RequisitesSettingsView
        screenBg={screenBg}
        title={title}
        onPressBack={onPressBack}
        companyNameLabel={companyNameLabel}
        companyNameValue={companyName}
        companyNamePlaceholder={companyNamePlaceholder}
        onChangeCompanyName={onChangeCompanyName}
        legalAddressLabel={legalAddressLabel}
        legalAddressValue={legalAddress}
        legalAddressPlaceholder={legalAddressPlaceholder}
        onChangeLegalAddress={onChangeLegalAddress}
        indexLabel={indexLabel}
        indexValue={index}
        indexPlaceholder={indexPlaceholder}
        onChangeIndex={onChangeIndex}
        cityRegionLabel={cityRegionLabel}
        cityRegionValue={cityRegionFinalValue}
        cityRegionPlaceholder={cityRegionPlaceholder}
        onPressCityRegion={onPressCityRegion}
        egghulLabel={egghulLabel}
        egghulValue={egghul}
        egghulPlaceholder={egghulPlaceholder}
        onChangeEgghul={onChangeEgghul}
        vatPayerLabel={vatPayerLabel}
        vatPayerChecked={vatPayerChecked}
        onToggleVatPayer={onToggleVatPayer}
        innLabel={innLabel}
        innValue={inn}
        innPlaceholder={innPlaceholder}
        onChangeInn={onChangeInn}
        contactPersonLabel={contactPersonLabel}
        contactPersonValue={contactPerson}
        contactPersonPlaceholder={contactPersonPlaceholder}
        onChangeContactPerson={onChangeContactPerson}
        phoneLabel={phoneLabel}
        phoneValue={phoneValue}
        emailLabel={emailLabel}
        emailValue={email}
        emailPlaceholder={emailPlaceholder}
        onChangeEmail={onChangeEmail}

        saveLabel={saveLabel}
        onPressSave={onPressSave}
      />
      <StatusModal
        visible={visible}
        title={i18n._(t`Реквизиты обновлены`)}
        description={i18n._(t`Изменения сохранены и применены к вашему профилю`)}
        buttonLabel={i18n._(t`Готово`)}
        onClose={hide}
        testIDPrefix='requisites-saved-modal'
      />
    </>
  );
});

