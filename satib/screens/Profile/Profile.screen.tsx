import React, { memo } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';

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
  avatarWrap: {
    width: s(62),
    height: s(62),
    borderRadius: s(31),
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarCameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: s(18),
    height: s(18),
    borderRadius: s(9),
    backgroundColor: '#5CAEF6',
    borderWidth: 2,
    borderColor: '#F2F3F5',
  },
  heroMeta: {
    flex: 1,
  },
  nameText: {
    color: '#1f1f1f',
    fontSize: 16,
  },
  ratingRow: {
    marginTop: vs(2),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
  },
  starText: {
    color: '#F3BC37',
  },
  ratingText: {
    color: '#2A2A2A',
  },
  reviewsText: {
    color: 'rgba(0,0,0,0.45)',
  },
  blockGap: {
    height: vs(14),
  },
});

