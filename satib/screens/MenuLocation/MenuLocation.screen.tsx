import React, { memo } from 'react';
import { View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFlatListScreen } from '@/components/Organisms/SettingsFlatListScreen';

import { createMenuLocationStyles } from './MenuLocation.styles';

export type MenuLocationViewProps = {
  screenBg: string;
  headerTitle: string;
  description: string;
  bottomInset: number;
  onPressBack: () => void;
  changeLocationLabel: string;
  clearLocationLabel: string;
  hasSavedLocation: boolean;
  onPressChangeLocation: () => void;
  onPressClearLocation: () => void;
};

export const MenuLocationView = memo(function MenuLocationView({
  screenBg,
  headerTitle,
  description,
  bottomInset,
  onPressBack,
  changeLocationLabel,
  clearLocationLabel,
  hasSavedLocation,
  onPressChangeLocation,
  onPressClearLocation,
}: MenuLocationViewProps) {
  const styles = React.useMemo(() => createMenuLocationStyles(), []);

  const footer = React.useMemo(
    () => (
      <View style={styles.footer}>
        <CtaButton
          label={changeLocationLabel}
          onPress={onPressChangeLocation}
          testID="menu-location-change-button"
        />
        {hasSavedLocation ? (
          <CtaButton
            variant="secondary"
            label={clearLocationLabel}
            onPress={onPressClearLocation}
            testID="menu-location-clear-button"
          />
        ) : null}
      </View>
    ),
    [
      changeLocationLabel,
      clearLocationLabel,
      hasSavedLocation,
      onPressChangeLocation,
      onPressClearLocation,
      styles.footer,
    ]
  );

  return (
    <SettingsFlatListScreen
      screenBg={screenBg}
      headerTitle={headerTitle}
      onPressBack={onPressBack}
      description={description}
      data={[]}
      keyExtractor={() => 'menu-location-empty'}
      renderItem={() => null}
      bottomInset={bottomInset}
      listFooterComponent={footer}
    />
  );
});
