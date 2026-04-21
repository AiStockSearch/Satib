import React, { memo, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { s, vs, ms } from '@/utils/scale';

import type { ProfileViewProps } from './Profile.types';
import { AvatarUpload } from '@/components/Molecules/AvatarUpload';
import { ProfileSummary } from '@/components/Molecules/ProfileSummary';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';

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
  isGuest,
  guestHint,
}: ProfileViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();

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
        guestAvatarSlot: {
          width: s(64),
          height: s(64),
          borderRadius: s(32),
          backgroundColor: colors.avatarUploadSlotBg,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: colors.settingsCardBorder,
          alignItems: 'center',
          justifyContent: 'center',
        },
        guestHint: {
          marginTop: vs(6),
          fontSize: ms(13),
          lineHeight: vs(18),
          color: colors.foregroundSubdued,
        },
      }),
    [colors.avatarUploadSlotBg, colors.foregroundSubdued, colors.settingsCardBorder]
  );

  if (isGuest) {
    return (
      <View style={themedStyles.screen} testID='profile-screen-guest'>
        <ScrollView
          contentContainerStyle={themedStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroRow}>
            <View style={themedStyles.guestAvatarSlot} />
            <View style={styles.guestHeroText}>
              <ProfileSummary name={name} rating={rating} reviewsCount={reviewsCount} />
              {guestHint ? <Text style={themedStyles.guestHint}>{guestHint}</Text> : null}
            </View>
          </View>

          <View style={styles.blockGap} />

          <SettingsActionBlock
            id='profile-guest-cta'
            rows={actionRows}
            separatorColor={separatorColor}
            backgroundColor={blockBackgroundColor}
            borderColor={blockBorderColor}
          />
        </ScrollView>
      </View>
    );
  }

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
  guestHeroText: {
    flex: 1,
    minWidth: 0,
  },
  blockGap: {
    height: vs(14),
  },
});
