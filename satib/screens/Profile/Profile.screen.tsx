import React, { memo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { s, vs } from '@/utils/scale';

import type { ProfileViewProps } from './Profile.types';
import { AvatarUpload } from '@/components/Molecules/AvatarUpload';
import { ProfileSummary } from '@/components/Molecules/ProfileSummary';

export const ProfileView = memo(function ProfileView({
  screenBg,
  name,
  rating,
  reviewsCount,
  financeRows,
  actionRows,
  logoutRows,
  separatorColor,
  bottomInset,
  topInset,
}: ProfileViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]} testID='profile-screen'>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: TAB_BAR_HEIGHT + vs(28) + bottomInset,paddingTop:topInset },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroRow}>
          <AvatarUpload/>
          <ProfileSummary name={name} rating={rating} reviewsCount={reviewsCount} />
        </View>

        <View style={styles.blockGap} />

        <SettingsActionBlock id='profile-finance' rows={financeRows} separatorColor={separatorColor} backgroundColor={''} borderColor={''} />

        <View style={styles.blockGap} />

        <SettingsActionBlock id='profile-actions' rows={actionRows} separatorColor={separatorColor} backgroundColor={''} borderColor={''} />

        <View style={styles.blockGap} />

        <SettingsActionBlock id='profile-logout' rows={logoutRows} separatorColor={separatorColor} backgroundColor={''} borderColor={''} />
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(14),
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(12),
    minHeight: vs(76),
  },
  blockGap: {
    height: vs(14),
  },
});

