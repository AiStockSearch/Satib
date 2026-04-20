import React, { memo, useCallback, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useLingui } from '@lingui/react';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/metrics';
import { Typography } from '@/components/Typography';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';
import { NotificationToggleItem } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import type {
  NotificationsSettingsRow,
  NotificationsSettingsViewProps,
} from './NotificationsSettings.types';
import { colors as colorsConstants } from '@/constants/Colors';
export const NotificationsSettingsView = memo(function NotificationsSettingsView({
  descriptionColor,
  headerTitle,
  description,
  rows,
  bottomInset,
  onPressBack,
  onToggle,
}: NotificationsSettingsViewProps) {
  const { i18n } = useLingui();
  const themedStyles = useMemo(
    () =>
      StyleSheet.create({
        description: {
          color: descriptionColor,
        },
      }),
    [descriptionColor]
  );

  const renderItem = useCallback(
    ({ item }: { item: NotificationsSettingsRow }) => {
      if (item.kind === 'sectionHeader') {
        return (
          <Typography variant='body' weight='semibold' style={styles.sectionHeader} testID={`notifications-settings-section-${item.id}`}>
            {item.title}
          </Typography>
        );
      }
      if (item.kind === 'info') {
        return (
          <View style={styles.infoBlock} testID={`notifications-settings-info-${item.id}`}>
            <Typography variant='body' weight='light' style={styles.infoText}>
              {item.message}
            </Typography>
            {item.actionLabel && item.onActionPress ? (
              <Pressable
                accessibilityRole='button'
                onPress={item.onActionPress}
                style={styles.infoAction}
                testID={`notifications-settings-info-action-${item.id}`}
              >
                <Typography variant='body' weight='semibold' style={styles.infoActionLabel}>
                  {item.actionLabel}
                </Typography>
              </Pressable>
            ) : null}
          </View>
        );
      }
      return <NotificationToggleItem item={item.item} onToggle={onToggle} />;
    },
    [i18n.locale, onToggle]
  );

  const keyExtractor = useCallback((item: NotificationsSettingsRow) => {
    if (item.kind === 'toggle') {
      return `toggle-${item.item.id}`;
    }
    return item.id;
  }, []);

  return (
    <View style={styles.screen}>
      <AppHeader 
          backgroundColor={colorsConstants.mainColor.background}
          actionGlyphTint={colorsConstants.mainColor.text} 
      title={headerTitle} canGoBack onPressBack={onPressBack} />
      <Typography weight='light' style={[styles.description, themedStyles.description]}>
        {description}
      </Typography>
      <FlatList
        data={rows}
        extraData={i18n.locale}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: TAB_BAR_HEIGHT + bottomInset + vs(20) }]}
        ItemSeparatorComponent={() => <View style={styles.itemGap} />}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  description: {
    fontSize: s(14),
    lineHeight: vs(16),
    marginBottom: vs(16),
    marginHorizontal: s(16),
  },
  content: {
    paddingHorizontal: s(16),
  },
  itemGap: {
    height: vs(4),
  },
  sectionHeader: {
    marginTop: vs(8),
    marginBottom: vs(4),
    fontSize: s(13),
  },
  infoBlock: {
    paddingVertical: vs(8),
  },
  infoText: {
    fontSize: s(14),
    lineHeight: vs(18),
  },
  infoAction: {
    marginTop: vs(10),
    alignSelf: 'flex-start',
  },
  infoActionLabel: {
    fontSize: s(14),
  },
});
