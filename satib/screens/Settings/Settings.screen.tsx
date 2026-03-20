import React, { memo, useCallback } from 'react';
import type { ListRenderItemInfo } from 'react-native';

import { SettingsActionBlock } from '@/components/Organisms/SettingsActionBlock';
import { SettingsFlatListScreen } from '@/components/Organisms/SettingsFlatListScreen';
import { vs } from '@/utils/scale';

import type { SettingsBlockModel, SettingsScreenViewProps } from './Settings.types';

export const SettingsScreenView = memo(function SettingsScreenView({
  screenBg,
  cardBorder,
  separatorColor,
  bottomInset,
  blocks,
  headerTitle,
  onPressBack,
}: SettingsScreenViewProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<SettingsBlockModel>) => (
      <SettingsActionBlock
        id={item.id}
        rows={item.rows}
        backgroundColor={item.backgroundColor}
        borderColor={cardBorder}
        separatorColor={separatorColor}
        testID={`settings-block-${item.id}`}
      />
    ),
    [cardBorder, separatorColor]
  );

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
    />
  );
});

