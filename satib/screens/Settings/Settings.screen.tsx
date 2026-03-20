import React, { memo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { AvatarUpload } from '@/components/Molecules/AvatarUpload';
import { ProfileSummary } from '@/components/Molecules/ProfileSummary';
import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { s, vs } from '@/utils/scale';

import type { SettingsScreenViewProps } from './Settings.types';

export const SettingsScreenView = memo(function SettingsScreenView({
  screenBg,
  topInset,
  cardBorder,
  separatorColor,
  bottomInset,
  blocks,
  avatarUri,
  onAvatarChange,
}: SettingsScreenViewProps) {
  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <FlatList
        data={blocks}
        keyExtractor={(x) => x.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: TAB_BAR_HEIGHT + vs(24) + bottomInset, paddingTop: topInset },
        ]}
        ListHeaderComponent={
          <View style={styles.profileHeader}>
            <AvatarUpload
              size={s(64)}
              initialUri={avatarUri}
              onUriChange={onAvatarChange}
              testID='settings-avatar'
            />
            <View style={styles.profileMeta}>
              <ProfileSummary name='Виктор Андреев' rating={4.9} reviewsCount={75} />
            </View>
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: vs(12) }} />}
        renderItem={({ item }) => (
          <SettingsActionBlock
            id={item.id}
            rows={item.rows}
            backgroundColor={item.backgroundColor}
            borderColor={cardBorder}
            separatorColor={separatorColor}
            testID={`settings-block-${item.id}`}
          />
        )}
        ListFooterComponent={<View style={{ height: vs(12) }} />}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    flexGrow: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(12),
    paddingBottom: vs(28),
    paddingTop: vs(32),
  },
  profileMeta: {
    justifyContent:'center',
    flex:1
  },
});

