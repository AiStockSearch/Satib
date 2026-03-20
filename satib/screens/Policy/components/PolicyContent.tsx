/* eslint-disable lingui/no-unlocalized-strings */
import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Typography } from '@/components/Typography';
import { LegalFooter } from '@/components/Organisms/LegalFooter';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

import type { PolicyHandlers, PolicyViewModel } from '../Policy.types';

type PolicyContentProps = {
  vm: PolicyViewModel;
} & PolicyHandlers;

const BulletRow = memo(function BulletRow({ text }: { text: string }) {
  return (
    <View style={styles.bulletRow}>
      <Typography variant='body' weight='regular' style={styles.bulletDot}>
        •
      </Typography>
      <Typography variant='body' weight='regular' style={styles.bulletText}>
        {text}
      </Typography>
    </View>
  );
});

const PolicySection = memo(function PolicySection({
  heading,
  paragraphs,
  bullets,
}: {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}) {
  return (
    <View style={styles.section}>
      <Typography variant='h1' weight='semibold' style={styles.sectionHeading}>
        {heading}
      </Typography>
      {paragraphs?.map((p, idx) => (
        <Typography key={`${heading}-${idx}`} variant='body' weight='regular' style={styles.paragraph}>
          {p}
        </Typography>
      ))}
      {bullets?.map((b, idx) => <BulletRow key={`${heading}-b-${idx}`} text={b} />)}
    </View>
  );
});

export const PolicyContent = memo(function PolicyContent({
  vm,
  onPressBack,
}: PolicyContentProps) {
  const colorScheme = useColorScheme();
  const backgroundColor = Colors[colorScheme].background;
  const iconColor = Colors[colorScheme].text;
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      bounces={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.contentContainer,
        { paddingTop: insets.top, backgroundColor },
      ]}
    >
      <View style={styles.headerRow}>
        <Pressable
          accessibilityRole='button'
          testID='policy-back-button'
          hitSlop={10}
          onPress={onPressBack}
          style={styles.backButton}
        >
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            size={20}
            tintColor={iconColor}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <Typography testID='policy-title' variant='h1' weight='semibold' style={styles.title}>
          {vm.title}
        </Typography>
        <Typography variant='body' weight='regular' style={styles.intro}>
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
              variant='body'
              weight='semibold'
              style={styles.contact}
            >
              {vm.contactEmailLabel} {vm.contactEmail}
            </Typography>
          ) : (
            <Typography
              testID='policy-email-link'
              onPress={() => Linking.openURL(`mailto:${vm.contactEmail}`)}
              variant='body'
              weight='semibold'
              style={styles.contact}
            >
              {vm.contactEmail}
            </Typography>
          )}
        </View>
      </View>

      <LegalFooter />
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: vs(24),
  },
  headerRow: {
    paddingHorizontal: s(16),
    paddingTop: vs(8),
  },
  backButton: {
    width: s(28),
    height: s(28),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: s(8),
    backgroundColor: '#F2F3F5',
  },
  body: {
    paddingHorizontal: s(16),
  },
  title: {
    marginTop: vs(8),
    marginBottom: vs(12),
  },
  intro: {
    marginBottom: vs(18),
  },
  section: {
    marginBottom: vs(22),
  },
  sectionHeading: {
    marginBottom: vs(10),
  },
  paragraph: {
    marginBottom: vs(6),
  },
  bulletRow: {
    flexDirection: 'row',
    gap: s(10),
    alignItems: 'flex-start',
    marginBottom: vs(6),
  },
  bulletDot: {
    opacity: 0.8,
  },
  bulletText: {
    flex: 1,
  },
  contact: {
    color: 'rgba(76, 177, 243, 0.9)',

    opacity: 0.9,
  },
  contactWrap: {
    marginBottom: vs(60),
    top: -20,
  },
});

