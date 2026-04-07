import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { PhoneField } from '@/components/Molecules/PhoneField';
import { AuthFlagSelectModal } from '@/components/Molecules/AuthFlagSelectModal';
import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { Typography } from '@/components/Typography';
import { getPhoneCountry } from '@/utils/phone';

import type { ListingWizardContactType } from '@/features/listing-wizard';

import type { ContactsWizardProps } from './types';

function buttonVariantByActive(isActive: boolean) {
  return isActive ? 'neutralSolid' : 'whiteSolid';
}

export function ContactsWizardView(props: ContactsWizardProps & { styles: any }) {
  const {
    contactType,
    name,
    email,
    phoneCountryId,
    phoneDigits,
    realtyHelpEnabled,
    onChangeContactType,
    onChangeName,
    onChangeEmail,
    onChangePhoneDigits,
    onChangePhoneCountryId,
    onToggleRealtyHelp,
    copy,
    testIDPrefix = 'listing-wizard-step6',
    styles,
  } = props;

  const country = useMemo(() => getPhoneCountry(phoneCountryId as any), [phoneCountryId]);

  const onPressType = (next: ListingWizardContactType) => onChangeContactType(next);
  const [countryModalVisible, setCountryModalVisible] = React.useState(false);

  return (
    <>
    <ScrollView contentContainerStyle={styles.root} testID={`${testIDPrefix}-root`}>
      {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
      <View testID="listing-wizard-step-6-root" />

      <View style={styles.tabsRow} testID={`${testIDPrefix}.tabs`}>
        <CtaButton
          testID={`${testIDPrefix}.tab.private`}
          label={copy.privateTabLabel}
          onPress={() => onPressType('private')}
          variant={buttonVariantByActive(contactType === 'private')}
          size="s"
          flex
        />
        <CtaButton
          testID={`${testIDPrefix}.tab.business`}
          label={copy.businessTabLabel}
          onPress={() => onPressType('business')}
          variant={buttonVariantByActive(contactType === 'business')}
          size="s"
          flex
        />
      </View>

      <View style={styles.fields}>
        <AppTextField
          testID={`${testIDPrefix}.name`}
          inputTestID={`${testIDPrefix}.name.input`}
          label={copy.nameLabel}
          value={name}
          placeholder={copy.namePlaceholder}
          onChangeText={onChangeName}
          inputProps={{ autoCapitalize: 'words', returnKeyType: 'next' }}
        />

        <AppTextField
          testID={`${testIDPrefix}.email`}
          inputTestID={`${testIDPrefix}.email.input`}
          label={copy.emailLabel}
          value={email}
          placeholder={copy.emailPlaceholder}
          onChangeText={onChangeEmail}
          inputProps={{ autoCapitalize: 'none', keyboardType: 'email-address', returnKeyType: 'next' }}
        />

        <PhoneField
          label={copy.phoneLabel}
          country={country}
          digits={phoneDigits}
          onChangeDigits={onChangePhoneDigits}
          onPressCountry={() => setCountryModalVisible(true)}
          testIDPrefix={`${testIDPrefix}.phone`}
        />
      </View>

      <View style={styles.infoBlock} testID={`${testIDPrefix}.realtyHelp`}>
        <View style={styles.infoHeaderRow}>
          <View style={styles.infoTextCol}>
            <Typography weight="semibold" variant="span">
              {copy.realtyHelpTitle}
            </Typography>
          </View>
          <SmoothToggleSwitch
            value={realtyHelpEnabled}
            onValueChange={onToggleRealtyHelp}
            testID={`${testIDPrefix}.realtyHelp.switch`}
          />
        </View>
        <Typography variant="caption">{copy.realtyHelpDescription}</Typography>
      </View>
    </ScrollView>
      <AuthFlagSelectModal
        visible={countryModalVisible}
        selectedId={phoneCountryId}
        onClose={() => setCountryModalVisible(false)}
        onSelect={(opt) => {
          onChangePhoneCountryId(opt.id);
          setCountryModalVisible(false);
        }}
        testIDPrefix={`${testIDPrefix}.countryModal`}
      />
    </>
  );
}

