/* eslint-disable lingui/no-unlocalized-strings */
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import type { PolicyHandlers, PolicyViewModel } from '../Policy.types';
import { PolicySection } from './PolicySection';
import { styles } from './styles';

type PolicyContentProps = {
  vm: PolicyViewModel;
} & PolicyHandlers;

export const PolicyContent = memo(function PolicyContent({
  vm,
  onPressBack,
}: PolicyContentProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        scrollCanvas: { backgroundColor: colorsConstants.mainColor.background },
        backButton: { backgroundColor: colorsConstants.mainColor.background },
        contactLink: { color: colorsConstants.external.text },
      }),
    [colors]
  );

  return (
    <>
      <AppHeader
        title={''}
        goBack={true}
        canGoBack={true}
        onPressBack={onPressBack}
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
      />
    <ScrollView
      bounces={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.contentContainer, themed.scrollCanvas,]}
    >
      <View style={styles.body}>
        <Typography testID='policy-title' weight='semibold' style={styles.title}>
          {vm.title}
        </Typography>
        <Typography  weight='regular' style={styles.intro}>
          {vm.intro}
        </Typography>

        {vm.sections.map((sct, idx) => (
          <PolicySection
            key={`${sct.heading}-${idx}`}
            heading={sct.heading}
            paragraphs={sct.paragraphs}
            bullets={sct.bullets}
          />
        ))}

        <View style={styles.contactWrap}>
          {vm.contactEmailLabel ? (
            <Typography
              testID='policy-email-link'
              onPress={() => Linking.openURL(`mailto:${vm.contactEmail}`)}
              weight='semibold'
              style={themed.contactLink}
            >
              {vm.contactEmailLabel} {vm.contactEmail}
            </Typography>
          ) : (
            <Typography
              testID='policy-email-link'
              onPress={() => Linking.openURL(`mailto:${vm.contactEmail}`)}
              weight='semibold'
              style={themed.contactLink}
            >
              {vm.contactEmail}
            </Typography>
          )}
        </View>
      </View>

      <LegalFooter />
    </ScrollView>
    </>

  );
});


