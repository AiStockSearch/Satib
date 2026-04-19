import { memo, useCallback, useMemo } from 'react';
import type { ListRenderItemInfo } from 'react-native';
import { StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { SettingsFlatListScreen } from '@/components/Organisms/SettingsFlatListScreen';
import { Typography } from '@/components/Typography';
import { vs } from '@/utils/scale';

import type { MenuBlockModel, MenuHomeViewProps } from './MenuHome.types';
import { colors as colorsConstants } from '@/constants/Colors';

export const MenuHomeView = memo(function MenuHomeView({
  screenBg,
  cardBg,
  cardBorder,
  bottomInset,
  headerTitle,
  blocks,
  onPressBack,
  supportPhoneLabel,
  supportWorkHoursText,
  onPressSupportCall,
}: MenuHomeViewProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<MenuBlockModel>) => (
      <SettingsActionBlock
        id={item.id}
        rows={item.rows}
        backgroundColor={cardBg}
        borderColor={cardBorder}
        testID={`menu-block-${item.id}`}
      />
    ),
    [cardBg, cardBorder]
  );

  const styles = useMemo(() => {
    return StyleSheet.create({
      footer: {
        paddingTop: vs(52),
      },
      footerWorkHours: {
        marginTop: vs(8),
        textAlign: 'center',
        color: colorsConstants.footerLink.text,
      },
    });
  }, []);

  const listFooterComponent = useMemo(() => {
    return (
      <View style={styles.footer}>
        <CtaButton
          label={supportPhoneLabel}
          onPress={onPressSupportCall}
          variant='successSolid'
          size='m'
          // fullWidth
          flex
          testID='menu-support-call'
        />
        <Typography weight='light' style={styles.footerWorkHours}>
          {supportWorkHoursText}
        </Typography>
      </View>
    );
  }, [onPressSupportCall, styles.footer, styles.footerWorkHours, supportPhoneLabel, supportWorkHoursText]);

  return (
    <SettingsFlatListScreen
      screenBg={screenBg}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      data={blocks}
      keyExtractor={(x) => x.id}
      renderItem={renderItem}
      bottomInset={bottomInset}
      separatorHeight={vs(12)}
      footerSpacerHeight={vs(12)}
      listFooterComponent={listFooterComponent}
    />
  );
});

