import React, { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { s, vs } from '@/utils/scale';

import type { ProfileViewProps } from './Profile.types';
import { AvatarUpload } from '@/components/Molecules/AvatarUpload';
import { ProfileSummary } from '@/components/Molecules/ProfileSummary';
import { colors as colorsConstants } from '@/constants/Colors';

export const ProfileView = memo(function ProfileView({
  screenBg,
  name,
  rating,
  reviewsCount,
  avatarUri,
  onAvatarUriChange,
  financeRows,
  actionRows,
  logoutRows,
  separatorColor,
  blockBackgroundColor,
  blockBorderColor,
  bottomInset,
  topInset,
}: ProfileViewProps) {
  const themedStyles = useMemo(
    () =>
      StyleSheet.create({
        screen: {
          flex: 1,
          backgroundColor: colorsConstants.mainColor.background,
        },
        content: {
          paddingHorizontal: s(16),
          paddingTop: topInset,
          paddingBottom: TAB_BAR_HEIGHT + vs(28) + bottomInset,
        },
      }),
    [bottomInset, screenBg, topInset]
  );

  return (
    <View style={themedStyles.screen} testID='profile-screen'>
      <ScrollView
        contentContainerStyle={themedStyles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroRow}>
          <AvatarUpload initialUri={avatarUri} onUriChange={onAvatarUriChange} />
          <ProfileSummary name={name} rating={rating} reviewsCount={reviewsCount} />
        </View>

        <View style={styles.blockGap} />

        <SettingsActionBlock
          id='profile-finance'
          rows={financeRows}
          separatorColor={separatorColor}
          backgroundColor={blockBackgroundColor}
          borderColor={blockBorderColor}
        />

        <View style={styles.blockGap} />

        <SettingsActionBlock
          id='profile-actions'
          rows={actionRows}
          separatorColor={separatorColor}
          backgroundColor={blockBackgroundColor}
          borderColor={blockBorderColor}
        />

        <View style={styles.blockGap} />

        <SettingsActionBlock
          id='profile-logout'
          rows={logoutRows}
          separatorColor={separatorColor}
          backgroundColor={blockBackgroundColor}
          borderColor={blockBorderColor}
        />
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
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

