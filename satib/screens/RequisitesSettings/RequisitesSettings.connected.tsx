import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import {
  formVmToUpsertRequisitesPayload,
  isForbiddenError,
  isNotFoundError,
  requisitesResponseToFormVm,
  type RequisitesFormVm,
  useUpsertRequisitesMutation,
  useUserMeQuery,
  useUserRequisitesQuery,
} from '@/api/users';
import { StatusModal } from '@/components/Modal/StatusModal';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { useAuth } from '@/navigation/auth/AuthContext';

import { RequisitesSettingsView } from './RequisitesSettings.screen';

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

export const RequisitesSettingsScreen = memo(function RequisitesSettingsScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();
  const {
    visible: forbiddenVisible,
    show: showForbidden,
    hide: hideForbidden,
  } = useModalVisible();
  const { isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const rq = useUserRequisitesQuery({ enabled: isSignedIn });
  const upsert = useUpsertRequisitesMutation();

  const basePhone = meQuery.data?.phone ?? '';

  const derivedForm = useMemo(() => {
    if (rq.data) return requisitesResponseToFormVm(rq.data);
    if (rq.isError && isNotFoundError(rq.error)) return emptyRequisitesForm(basePhone);
    return emptyRequisitesForm(basePhone);
  }, [basePhone, rq.data, rq.error, rq.isError]);

  const [form, setForm] = useState<RequisitesFormVm>(() => emptyRequisitesForm(''));

  useEffect(() => {
    setForm(derivedForm);
  }, [derivedForm]);

  useEffect(() => {
    if (rq.isFetched && rq.isError && isForbiddenError(rq.error)) {
      showForbidden();
    }
  }, [rq.error, rq.isError, rq.isFetched, showForbidden]);

  const loadForbidden = rq.isError && isForbiddenError(rq.error);

  const title = i18n._(t`Реквизиты`);
  const companyNameLabel = i18n._(t`Юридическое название компании`);
  const companyNamePlaceholder = i18n._(t`Введите название компании`);

  const legalAddressLabel = i18n._(t`Юридический адрес`);
  const legalAddressPlaceholder = i18n._(t`Адрес компании`);

  const indexLabel = i18n._(t`Индекс`);
  const indexPlaceholder = i18n._(t`Введите индекс компании`);

  const cityRegionLabel = i18n._(t`Город, область`);
  const cityRegionPlaceholder = i18n._(t`Местоположение компании`);

  const egghulLabel = i18n._(t`Егрул`);
  const egghulPlaceholder = i18n._(t`Введите ЕГРЮЛ компании`);

  const vatPayerLabel = i18n._(t`Плательщик НДС`);
  const innLabel = i18n._(t`ИНН`);
  const innPlaceholder = i18n._(t`Введите идентификационный код`);

  const contactPersonLabel = i18n._(t`Контактное лицо`);
  const contactPersonPlaceholder = i18n._(t`Введите ФИО контактного лица`);

  const phoneLabel = i18n._(t`Номер телефона`);
  const emailLabel = i18n._(t`Email-адрес`);
  const emailPlaceholder = i18n._(t`Введите email`);

  const saveLabel = i18n._(t`Сохранить`);

  const onChangeCompanyName = useCallback((value: string) => {
    setForm((s) => ({ ...s, companyName: value }));
  }, []);
  const onChangeLegalAddress = useCallback((value: string) => {
    setForm((s) => ({ ...s, legalAddress: value }));
  }, []);
  const onChangeIndex = useCallback((value: string) => {
    setForm((s) => ({ ...s, index: value }));
  }, []);
  const onChangeEgghul = useCallback((value: string) => {
    setForm((s) => ({ ...s, egghul: value }));
  }, []);
  const onToggleVatPayer = useCallback(() => {
    setForm((s) => ({ ...s, vatPayerChecked: !s.vatPayerChecked }));
  }, []);
  const onChangeInn = useCallback((value: string) => {
    setForm((s) => ({ ...s, inn: value }));
  }, []);
  const onChangeContactPerson = useCallback((value: string) => {
    setForm((s) => ({ ...s, contactPerson: value }));
  }, []);
  const onChangeEmail = useCallback((value: string) => {
    setForm((s) => ({ ...s, email: value }));
  }, []);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressCityRegion = useCallback(() => {
    void form.region;
  }, [form.region]);

  const onPressSave = useCallback(() => {
    if (loadForbidden || upsert.isPending) return;
    upsert.mutate(formVmToUpsertRequisitesPayload(form), {
      onSuccess: () => {
        show();
      },
    });
  }, [form, loadForbidden, show, upsert]);

  return (
    <>
      <RequisitesSettingsView
        title={title}
        onPressBack={onPressBack}
        companyNameLabel={companyNameLabel}
        companyNameValue={form.companyName}
        companyNamePlaceholder={companyNamePlaceholder}
        onChangeCompanyName={onChangeCompanyName}
        legalAddressLabel={legalAddressLabel}
        legalAddressValue={form.legalAddress}
        legalAddressPlaceholder={legalAddressPlaceholder}
        onChangeLegalAddress={onChangeLegalAddress}
        indexLabel={indexLabel}
        indexValue={form.index}
        indexPlaceholder={indexPlaceholder}
        onChangeIndex={onChangeIndex}
        cityRegionLabel={cityRegionLabel}
        cityRegionValue={form.region}
        cityRegionPlaceholder={cityRegionPlaceholder}
        onPressCityRegion={onPressCityRegion}
        egghulLabel={egghulLabel}
        egghulValue={form.egghul}
        egghulPlaceholder={egghulPlaceholder}
        onChangeEgghul={onChangeEgghul}
        vatPayerLabel={vatPayerLabel}
        vatPayerChecked={form.vatPayerChecked}
        onToggleVatPayer={onToggleVatPayer}
        innLabel={innLabel}
        innValue={form.inn}
        innPlaceholder={innPlaceholder}
        onChangeInn={onChangeInn}
        contactPersonLabel={contactPersonLabel}
        contactPersonValue={form.contactPerson}
        contactPersonPlaceholder={contactPersonPlaceholder}
        onChangeContactPerson={onChangeContactPerson}
        phoneLabel={phoneLabel}
        phoneValue={form.phone}
        emailLabel={emailLabel}
        emailValue={form.email}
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
      <StatusModal
        visible={forbiddenVisible}
        title={i18n._(t`Недостаточно прав`)}
        description={i18n._(t`Реквизиты доступны для бизнес-аккаунтов`)}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={hideForbidden}
        testIDPrefix='requisites-forbidden-modal'
      />
    </>
  );
});
